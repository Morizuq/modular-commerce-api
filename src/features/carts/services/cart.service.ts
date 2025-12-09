import { PrismaClient } from '@prisma/client';
import { unifiedResponse } from 'uni-response';

import { UploadService } from '../../../features/upload/services/upload.service';

import { CartRepository } from '../repositories/cart.repository';

export class CartService {
  private cartRepository: CartRepository;
  private prismaClient: PrismaClient;
  private uploadService: UploadService;
  constructor(
    cartRepository: CartRepository,
    prismaClient: PrismaClient,
    uploadService: UploadService,
  ) {
    this.cartRepository = cartRepository;
    this.prismaClient = prismaClient;
    this.uploadService = uploadService;
  }

  async heartbeat() {
    return unifiedResponse(true, 'Ok, From cart service');
  }

  async addToCart(
    userId: string,
    productId: string,
    specId: string,
    colorId: string,
    qty: number = 1,
  ) {
    if (qty <= 0) {
      return unifiedResponse(false, 'Quantity must be greater than zero');
    }

    // Read product stock from the database
    const color = await this.prismaClient.productColor.findUnique({
      where: { id: colorId },
      select: { quantity: true },
    });

    if (!color) return unifiedResponse(false, 'Selected color not found');

    const existingItem = await this.cartRepository.findCartItem(userId, specId, colorId);

    const existingQty = existingItem ? existingItem.quantity : 0;

    if (qty + existingQty > color.quantity) {
      return unifiedResponse(false, 'Quantity exceeds available stock');
    }

    try {
      await this.cartRepository.addOrIncrementItem(userId, productId, specId, colorId, qty);
      return unifiedResponse(true, 'Item added to cart successfully');
    } catch (error) {
      return unifiedResponse(false, 'Failed to add item to cart', error as any);
    }
  }

  async decrementFromCart(userId: string, specId: string, colorId: string, qty: number = 1) {
    if (qty <= 0) {
      return unifiedResponse(false, 'Quantity must be greater than zero');
    }

    try {
      await this.cartRepository.decrementItem(userId, specId, colorId, qty);
      return unifiedResponse(true, 'Item decremented from cart successfully');
    } catch (error) {
      return unifiedResponse(false, 'Failed to decrement item from cart');
    }
  }

  async setCartItemQuantity(
    userId: string,
    productId: string,
    specId: string,
    colorId: string,
    qty: number,
  ) {
    if (qty < 0) {
      return unifiedResponse(false, 'Quantity cannot be negative');
    }

    const color = await this.prismaClient.productColor.findUnique({
      where: { id: colorId },
      select: { quantity: true },
    });

    if (!color) return unifiedResponse(false, 'Color not found');

    if (qty > color.quantity) {
      return unifiedResponse(false, 'Quantity exceeds available stock');
    }

    try {
      await this.cartRepository.setItemQuantity(userId, specId, colorId, qty);
      return unifiedResponse(true, 'Item quantity set successfully');
    } catch (error) {
      return unifiedResponse(false, 'Failed to set item quantity', error as any);
    }
  }
  async clearCart(userId: string) {
    try {
      await this.cartRepository.clearUserCart(userId);
      return unifiedResponse(true, 'Cart cleared successfully');
    } catch (error) {
      return unifiedResponse(false, 'Failed to clear cart');
    }
  }

  async getCart(userId: string) {
    try {
      const response = await this.cartRepository.getMyCart(userId);

      // Resolve signed URLs for images
      const resolvedItems = await Promise.all(
        response.cartItems.map(async item => {
          const signedImage = await this.uploadService.getSignedUrl(item.image);
          return {
            ...item,
            image: signedImage,
          };
        }),
      );

      return unifiedResponse(true, 'Cart retrieved', {
        cartItems: resolvedItems,
        numItemsInCart: response.numItemsInCart,
        cartTotal: response.cartTotal,
      });
    } catch (error) {
      console.error(error);
      return unifiedResponse(false, 'Failed to retrieve cart');
    }
  }

  async verifyCartBeforeCheckout(userId: string) {
    const cartItems = await this.cartRepository.getUserCart(userId);

    if (cartItems.length === 0) {
      return unifiedResponse(false, 'Cart is empty');
    }

    for (const item of cartItems) {
      const availableQty = item.color.quantity;

      if (item.quantity > availableQty) {
        return unifiedResponse(
          false,
          `Insufficient quantity for product ID: ${item.product.id}, Spec ID: ${item.specId}, Color ID: ${item.colorId}`,
        );
      }
    }

    return unifiedResponse(true, 'Cart verified', cartItems);
  }
}
