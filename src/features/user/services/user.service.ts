import bcrypt from 'bcrypt';
import crypto from 'crypto';
import { unifiedResponse } from 'uni-response';

import { ERROR, SUCCESS } from '../../../constants/messages';
import { generateToken } from '../../../utils/generate-token.util';
import { UserRepository } from '../repositories/user.repository';
import { LoginInputTypes, RegisterInputTypes } from '../types/user.types';
import { OAuth2Client } from 'google-auth-library';
import { env } from '../../../config/env-config';
import { MailService } from './mail.services';

const client = new OAuth2Client(env.GOOGLE_CLIENT_ID);

export class UserService {
  constructor(private readonly userRepository: UserRepository,
    private readonly mailService: MailService
  ) { }

  async heartbeat() {
    return unifiedResponse(true, 'Ok, From user');
  }


  async googleAuth(idToken: string) {
    const ticket = await client.verifyIdToken({
      idToken,
      audience: env.GOOGLE_CLIENT_ID || '',
    });

    const payload = ticket.getPayload();

    if (!payload) {
      return unifiedResponse(false, 'Invalid Google ID Token');
    }

    const { sub: googleId, email, email_verified, given_name, family_name } = payload;


    if (!email_verified) {
      return { success: false, message: "Email not verified by Google" };
    }

    let user = await this.userRepository.findUserByGoogleId(googleId);

    if (!user) {
      user = await this.userRepository.findUserByEmail(email!);
    }

    if (!user) {
      // Register new user
      user = await this.userRepository.createGoogleUser({
        email: email!,
        firstName: given_name || '',
        lastName: family_name || '',
        googleId,
      });
    }

    const token = generateToken(user.id, user.role?.name || 'user');
    return unifiedResponse(true, SUCCESS.LOGIN_SUCCESSFUL, { token });
  }

  async login(loginInputObj: LoginInputTypes) {
    const { email, password } = loginInputObj;
    const user = await this.userRepository.findUserByEmail(email);

    if (!user) {
      return unifiedResponse(false, ERROR.USER_NOT_FOUND);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password || '');
    if (!isPasswordValid) {
      return unifiedResponse(false, 'Invalid credentials');
    }

    const token = generateToken(user.id, user.role?.name || 'user');
    return unifiedResponse(true, SUCCESS.LOGIN_SUCCESSFUL, { token });
  }

  async register(registerInputObj: RegisterInputTypes) {
    const { email, password, firstName } = registerInputObj;

    const existingUser = await this.userRepository.findUserByEmail(email);
    if (existingUser) {
      return unifiedResponse(false, ERROR.USER_EXISTS_WITH_EMAIL);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await this.userRepository.createUser({
      email,
      password: hashedPassword,
      firstName,
    });

    const token = generateToken(newUser.id, newUser.role?.name || 'user');
    return unifiedResponse(true, SUCCESS.REGISTRATION_SUCCESSFUL, { token });
  }

  async getProfile(userId: string) {
    const user = await this.userRepository.findUserById(userId);
    if (!user) {
      return unifiedResponse(false, ERROR.USER_NOT_FOUND);
    }
    return unifiedResponse(true, SUCCESS.USER_FOUND, user);
  }

  async updateProfile(userId: string, updateData: Partial<{ firstName: string; lastName: string }>) {
    const user = await this.userRepository.findUserById(userId);
    if (!user) return unifiedResponse(false, ERROR.USER_NOT_FOUND);

    const updatedUser = await this.userRepository.updateUserProfile(userId, updateData);
    if (!updatedUser) {
      return unifiedResponse(false, ERROR.USER_NOT_FOUND);
    }
    return unifiedResponse(true, SUCCESS.USER_PROFILE_UPDATED, updatedUser);
  }

  async changePassword(userId: string, newPassword: string, currentPassword: string) {
    const user = await this.userRepository.findUserByIdWithPassword(userId);
    if (!user) return unifiedResponse(false, ERROR.USER_NOT_FOUND);

    if (!user.password) {
      return unifiedResponse(false, 'Password change not allowed for OAuth users');
    }

    const valid = await bcrypt.compare(currentPassword, user.password);
    if (!valid) {
      return unifiedResponse(false, 'Current password is incorrect');
    }

    const newPasswordSameAsOld = await bcrypt.compare(newPassword, user.password);

    if (newPasswordSameAsOld) {
      return unifiedResponse(false, 'New password must be different from the current password');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const result = await this.userRepository.updateUserPassword(userId, hashedPassword);
    return unifiedResponse(true, SUCCESS.PASSWORD_CHANGED, result);
  }

  async forgotPassword(email: string) {
    const user = await this.userRepository.findUserByEmail(email);
    if (!user) return unifiedResponse(true, "If that email exists, a reset link was sent");

    const token = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 1000 * 60 * 15);

    const hashed = crypto.createHash('sha256').update(token).digest('hex');

    await this.userRepository.storePasswordResetToken(user.id, hashed, expiresAt);

    // send email
    await this.mailService.sendResetMail(email, token);

    return unifiedResponse(true, "Reset email sent");
  }

  async resetPassword(token: string, newPassword: string) {
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    const reset = await this.userRepository.findResetToken(hashedToken);
    if (!reset || reset.expiresAt < new Date()) {
      return unifiedResponse(false, "Reset token invalid or expired");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await this.userRepository.updateUserPassword(reset.userId, hashedPassword);

    await this.userRepository.invalidateResetToken(hashedToken);

    return unifiedResponse(true, "Password reset successful");
  }



  /**
   * ADMIN Creation
   */
  async createAdmin(registerInputObj: RegisterInputTypes) {
    const { email, password, firstName } = registerInputObj;

    const existingUser = await this.userRepository.findUserByEmail(email);
    if (existingUser) {
      return unifiedResponse(false, ERROR.USER_EXISTS_WITH_EMAIL);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Fetch 'admin' role
    const adminRole = await this.userRepository.findRoleByName('admin');
    if (!adminRole) {
      return unifiedResponse(false, 'Admin role not found in DB');
    }

    const newUser = await this.userRepository.createSpecialRole({
      email,
      password: hashedPassword,
      firstName,
      roleId: adminRole.id,
    });

    const token = generateToken(newUser.id, 'admin');
    return unifiedResponse(true, SUCCESS.ADMIN_CREATION_SUCCESSFUL, { token });
  }
}
