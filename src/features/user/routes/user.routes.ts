import { Router } from 'express';

import { PrismaService } from '../../../config/prisma.config';
import { auth, checkUserRole } from '../../../middleware/auth.middleware';
import { validateRequest } from '../../../middleware/validation.middleware';
import { UserController } from '../controllers/user.controller';
import { UserRepository } from '../repositories/user.repository';
import { changePasswordSchema, forgotPasswordSchema, loginSchema, registerSchema, resetPasswordSchema, updateProfileSchema } from '../schemas/user.schema';
import { UserService } from '../services/user.service';
import { NodemailerService } from '../services/mail.services';

// Dependency Injection
const prismaService = PrismaService.getInstance();
const prisma = prismaService.client; // Get the PrismaClient instance
const userRepository = new UserRepository(prisma);
const mailService = new NodemailerService();
const userService = new UserService(userRepository, mailService);
const userController = new UserController(userService);

const router = Router();

router.get('/', userController.heartbeat);
router.post('/register', validateRequest(registerSchema), userController.register);
router.post('/login', validateRequest(loginSchema), userController.login);
router.post('/google-auth', userController.googleAuth);
router.post('/forgot-password', validateRequest(forgotPasswordSchema), userController.forgotPassword);
router.post('/reset-password', validateRequest(resetPasswordSchema), userController.resetPassword);
router.put('/change-password', auth,
    validateRequest(changePasswordSchema), userController.changePassword);
router.put(
    '/update-profile',
    auth,
    validateRequest(updateProfileSchema),
    userController.updateProfile,
);
// -- ADMIN Creation Route
router.post('/create-admin', validateRequest(registerSchema), userController.createAdmin);
router.get('/profile', auth, userController.getProfile);

export default router;
