import { NextFunction, Request, Response } from 'express';

import { AuthenticatedRequest } from '../../../types/authenticated.request.type';

import { OrderServices } from '../services/order.services';
export class OrderController {
  private orderServices: OrderServices;

  constructor(orderServices: OrderServices) {
    this.orderServices = orderServices;
  }

  heartbeat = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.orderServices.heartbeat();
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  // createOrder = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  //     try {
  //         const orderData = req.body;
  //         const result = await this.orderServices.createOrder(orderData);
  //         res.status(result.success ? 201 : 400).json(result);
  //     } catch (error) {
  //         next(error);
  //     }
  // }

  getOrderById = async (
    req: Request<{ orderId: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { orderId } = req.params;
      const result = await this.orderServices.getOrderById(orderId);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  listOrders = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.orderServices.listOrders();
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  listMyOrders = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.userId;
      console.log('Authenticated userId:', userId);
      if (!userId) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }
      const result = await this.orderServices.listUserOrders(userId);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      // console.error('Error in listMyOrders:', error);
      next(error);
    }
  };

  listUserOrders = async (
    req: Request<{ userId: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { userId } = req.params;
      const result = await this.orderServices.listUserOrders(userId);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  updateOrder = async (
    req: Request<{ orderId: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { orderId } = req.params;
      const updateData = req.body;
      const result = await this.orderServices.updateOrder(orderId, updateData);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };
  deleteOrder = async (
    req: Request<{ orderId: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { orderId } = req.params;
      const result = await this.orderServices.deleteOrder(orderId);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };
}
