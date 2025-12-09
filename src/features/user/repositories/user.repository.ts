import { PrismaClient } from '@prisma/client';

export class UserRepository {
  private prisma: PrismaClient;

  constructor(prismaClient: PrismaClient) {
    this.prisma = prismaClient;
  }

  async findUserByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        password: true,
        role: { select: { name: true } },
      },
    });
  }

  async findRoleByName(name: string) {
    return this.prisma.roles.findFirst({
      where: { name },
    });
  }

  async findUserById(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: { select: { name: true } },
      },
    });
  }

  async findUserByIdWithPassword(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        password: true
      },
    });
  }

  async createUser(data: { email: string; password: string; firstName: string }) {
    return this.prisma.user.create({
      data,
      select: {
        id: true,
        role: { select: { name: true } },
      },
    });
  }

  async createGoogleUser(data: {
    email: string;
    firstName: string | null;
    lastName: string | null;
    googleId: string;
  }) {
    return this.prisma.user.create({
      data,
      select: {
        id: true,
        password: true,
        role: { select: { name: true } },
      },
    });
  }

  async findUserByGoogleId(googleId: string) {
    return this.prisma.user.findUnique({
      where: { googleId },
      select: {
        id: true,
        password: true,
        role: { select: { name: true } },
      },
    });
  }

  async updateUserProfile(userId: string, data: Partial<{ firstName: string; lastName: string }>) {
    return this.prisma.user.update({
      where: { id: userId },
      data,
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        role: { select: { name: true } },
      },
    });
  }

  async updateUserPassword(userId: string, newPassword: string) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { password: newPassword },
      select: {
        id: true,
        role: { select: { name: true } },
      },
    });
  }

  async storePasswordResetToken(userId: string, hashedToken: string, expiresAt: Date) {
    return this.prisma.passwordResetToken.create({
      data: {
        token: hashedToken,
        userId,
        expiresAt,
      }
    });
  }

  async findResetToken(hashedToken: string) {
    return this.prisma.passwordResetToken.findFirst({
      where: {
        token: hashedToken,
        used: false,
        expiresAt: {
          gt: new Date(),
        }
      },
      include: {
        user: {
          select: {
            id: true,
            password: true
          }
        }
      }
    });
  }

  async invalidateResetToken(hashedToken: string) {
    return this.prisma.passwordResetToken.update({
      where: { token: hashedToken },
      data: { used: true }
    });
  }



  async createSpecialRole(data: {
    email: string;
    password: string;
    firstName: string;
    roleId: string;
  }) {
    return this.prisma.user.create({
      data,
      select: {
        id: true,
        role: { select: { name: true } },
      },
    });
  }
}
