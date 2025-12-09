import { NextFunction, Request, Response } from 'express';

import { AuthenticatedRequest } from '../../../types/authenticated.request.type';

import { CartService } from '../services/cart.service';

export class CartController {
  private cartService: CartService;
  constructor(cartService: CartService) {
    this.cartService = cartService;
  }

  heartbeat = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.cartService.heartbeat();
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  addToCart = async (
    req: AuthenticatedRequest<
      {},
      {},
      { productId: string; quantity?: number; specId: string; colorId: string }
    >,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.userId;

      if (!userId) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }

      const { productId, quantity, specId, colorId } = req.body;
      const qty = quantity ?? 1;
      const result = await this.cartService.addToCart(userId, productId, specId, colorId, qty);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  decrementFromCart = async (
    req: AuthenticatedRequest<
      {},
      {},
      { productId: string; quantity?: number; specId: string; colorId: string }
    >,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.userId;
      if (!userId) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }
      const { productId, quantity, specId, colorId } = req.body;
      const qty = quantity ?? 1;
      const result = await this.cartService.decrementFromCart(userId, specId, colorId, qty);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  setCartItemQuantity = async (
    req: AuthenticatedRequest<
      {},
      {},
      { productId: string; quantity: number; specId: string; colorId: string }
    >,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.userId;
      if (!userId) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }
      const { productId, quantity, specId, colorId } = req.body;

      const result = await this.cartService.setCartItemQuantity(
        userId,
        productId,
        specId,
        colorId,
        quantity,
      );
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  getCart = async (
    req: AuthenticatedRequest<{}>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.userId;
      if (!userId) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }
      const result = await this.cartService.getCart(userId);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  clearCart = async (
    req: AuthenticatedRequest<{}>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.userId;
      if (!userId) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }
      const result = await this.cartService.clearCart(userId);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };
}
