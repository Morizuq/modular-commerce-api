import { PrismaClient } from '@prisma/client';

export class CartRepository {
  private prismaClient: PrismaClient;

  constructor(prismaClient: PrismaClient) {
    this.prismaClient = prismaClient;
  }

  async findCartItem(userId: string, specId: string, colorId: string) {
    return this.prismaClient.cartItem.findUnique({
      where: { userId_specId_colorId: { userId, specId, colorId } },
    });
  }

  async addOrIncrementItem(
    userId: string,
    productId: string,
    specId: string,
    colorId: string,
    qty: number = 1,
  ) {
    return this.prismaClient.cartItem.upsert({
      where: {
        userId_specId_colorId: { userId, specId, colorId },
      },
      update: {
        quantity: { increment: qty },
      },
      create: {
        userId,
        productId,
        specId,
        colorId,
        quantity: qty,
      },
    });
  }

  async decrementItem(userId: string, specId: string, colorId: string, qty: number = 1) {
    return this.prismaClient.$transaction(async tx => {
      const item = await tx.cartItem.findUnique({
        where: { userId_specId_colorId: { userId, specId, colorId } },
      });

      if (!item) return null;

      const newQty = item.quantity - qty;

      if (newQty <= 0) {
        await tx.cartItem.delete({
          where: { userId_specId_colorId: { userId, specId, colorId } },
        });
        return null;
      }

      return tx.cartItem.update({
        where: { userId_specId_colorId: { userId, specId, colorId } },
        data: { quantity: newQty },
      });
    });
  }

  async setItemQuantity(userId: string, specId: string, colorId: string, qty: number) {
    if (qty <= 0) {
      return this.prismaClient.cartItem.delete({
        where: { userId_specId_colorId: { userId, specId, colorId } },
      });
    }

    return this.prismaClient.cartItem.update({
      where: { userId_specId_colorId: { userId, specId, colorId } },
      data: { quantity: qty },
    });
  }

  async clearUserCart(userId: string) {
    return this.prismaClient.cartItem.deleteMany({
      where: { userId },
    });
  }

  async getUserCart(userId: string) {
    return this.prismaClient.cartItem.findMany({
      where: { userId },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            description: true,
            category: true,
            stock: true,
            images: true,
            collection: true,
          },
        },
        spec: true,
        color: true,
      },
    });
  }

  async getMyCart(userId: string) {
    const cartItems = await this.prismaClient.cartItem.findMany({
      where: { userId },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            description: true,
            category: true,
            stock: true,
            images: true,
            collection: true,
          },
        },
        spec: {
          select: {
            id: true,
            size: true,
            originalPrice: true,
            discountPrice: true,
          },
        },
        color: {
          select: {
            id: true,
            color: true,
            quantity: true,
          },
        },
      },
    });

    const transformed = cartItems.map(item => ({
      id: item.id,
      name: item.product.name,
      image: item.product.images[0] || '', // first image as primary
      category: item.product.category,
      size: item.spec?.size,
      quantity: item.quantity,
      originalPrice: item.spec?.originalPrice ?? 0,
      discountPrice: item.spec?.discountPrice ?? item.spec?.originalPrice ?? 0,
      color: item.color?.color,
      stock: item.color?.quantity ?? item.product.stock,
    }));

    const numItemsInCart = transformed.reduce((acc, item) => acc + item.quantity, 0);
    const cartTotal = transformed.reduce(
      (acc, item) => acc + item.discountPrice * item.quantity,
      0,
    );

    return {
      cartItems: transformed,
      numItemsInCart,
      cartTotal,
    };
  }
}
