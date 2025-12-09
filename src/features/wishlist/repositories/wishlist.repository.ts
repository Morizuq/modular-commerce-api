import { PrismaClient } from '@prisma/client';

// users favorites
export class WishlistRepository {
  private prismaClient: PrismaClient;

  constructor(prismaClient: PrismaClient) {
    this.prismaClient = prismaClient;
  }

  async getWishlistByUserId(userId: string) {
    return this.prismaClient.favorite.findMany({
      where: { userId },
      include: { product: true },
    });
  }

  async addToWishlist(userId: string, productId: string) {
    return this.prismaClient.favorite.create({
      data: {
        userId,
        productId,
      },
    });
  }

  async removeFromWishlist(userId: string, productId: string) {
    return this.prismaClient.favorite.deleteMany({
      where: {
        userId,
        productId,
      },
    });
  }

  // async isInWishlist(userId: string, productId: string) {
  //     const favorite = await this.prismaClient.favorite.findUnique({
  //         where: {
  //             userId_productId: {
  //                 userId,
  //                 productId,
  //             },
  //         },
  //     });
  //     return favorite !== null;
  // }

  async clearWishlist(userId: string) {
    return this.prismaClient.favorite.deleteMany({
      where: { userId },
    });
  }
}
