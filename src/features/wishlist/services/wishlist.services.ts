import { unifiedResponse } from 'uni-response';

import { WishlistRepository } from '../repositories/wishlist.repository';

export class WishlistService {
  private wishlistRepository: WishlistRepository;

  constructor(wishlistRepository: WishlistRepository) {
    this.wishlistRepository = wishlistRepository;
  }

  async heartbeat() {
    return unifiedResponse(true, 'Wishlist service is operational');
  }

  async getWishlistByUserId(userId: string) {
    const wishlistItems = await this.wishlistRepository.getWishlistByUserId(userId);
    return unifiedResponse(true, 'Wishlist retrieved successfully', wishlistItems);
  }

  async addToWishlist(userId: string, productId: string) {
    try {
      const newItem = await this.wishlistRepository.addToWishlist(userId, productId);
      return unifiedResponse(true, 'Item added to wishlist successfully', newItem);
    } catch (error) {
      return unifiedResponse(false, 'Failed to add item to wishlist', error as any);
    }
  }

  async removeFromWishlist(userId: string, productId: string) {
    try {
      await this.wishlistRepository.removeFromWishlist(userId, productId);
      return unifiedResponse(true, 'Item removed from wishlist successfully');
    } catch (error) {
      return unifiedResponse(false, 'Failed to remove item from wishlist', error as any);
    }
  }

  async clearWishlist(userId: string) {
    try {
      await this.wishlistRepository.clearWishlist(userId);
      return unifiedResponse(true, 'Wishlist cleared successfully');
    } catch (error) {
      return unifiedResponse(false, 'Failed to clear wishlist', error as any);
    }
  }
}
