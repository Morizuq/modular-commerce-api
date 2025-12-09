import { NextFunction, Request, Response } from 'express';

import { AuthenticatedRequest } from '../../../types/authenticated.request.type';

import { WishlistService } from '../services/wishlist.services';

export class WishlistController {
  private wishlistService: WishlistService;

  constructor(wishlistService: WishlistService) {
    this.wishlistService = wishlistService;
  }

  heartbeat = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.wishlistService.heartbeat();
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  getWishlistByUserId = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.userId;
      if (!userId) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }

      const result = await this.wishlistService.getWishlistByUserId(userId);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  // toggleWishlistItem = async (req: Request<{ userId: string; productId: string }>, res: Response, next: NextFunction): Promise<void> => {
  //     try {
  //         const { userId, productId } = req.params;
  //         const result = await this.wishlistService.toggleWishlistItem(userId, productId);
  //         res.status(result.success ? 200 : 400).json(result);
  //     } catch (error) {
  //         next(error);
  //     }
  // }

  addWishlistItem = async (
    req: AuthenticatedRequest<{ productId: string }, {}, {}>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.userId;
      const { productId } = req.params;

      if (!userId) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }
      const result = await this.wishlistService.addToWishlist(userId, productId);
      res.status(result.success ? 201 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  removeWishlistItem = async (
    req: AuthenticatedRequest<{ productId: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.userId;
      const { productId } = req.params;
      if (!userId) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }
      const result = await this.wishlistService.removeFromWishlist(userId, productId);

      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  clearWishlist = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.userId;
      if (!userId) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }
      const result = await this.wishlistService.clearWishlist(userId);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };
}
