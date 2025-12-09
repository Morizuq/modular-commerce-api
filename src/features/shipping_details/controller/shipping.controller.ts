import { NextFunction, Request, Response } from 'express';

import { AuthenticatedRequest } from '../../../types/authenticated.request.type';

import { ShippingServices } from '../services/shipping.services';
import { ShippingDetails } from '../types/shipping.types';

export class ShippingController {
  private shippingServices: ShippingServices;

  constructor(shippingServices: ShippingServices) {
    this.shippingServices = shippingServices;
  }

  heartbeat = async (req: Request, res: Response, next: NextFunction) => {
    const result = await this.shippingServices.heartbeat();
    res.status(result.success ? 200 : 400).json(result);
  };

  saveShippingDetails = async (
    req: AuthenticatedRequest<{}, {}, ShippingDetails>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    const userId = req.userId;

    try {
      if (!userId) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }
      const shippingData = req.body;

      const result = await this.shippingServices.saveShippingDetails(userId, shippingData);
      res.status(result.success ? 201 : 400).json(result);
    } catch (error) {
      console.error('Error in saveShippingDetails:', error);
      next(error);
    }
  };

  getShippingDetails = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    const userId = req.userId;
    if (!userId) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }
    const result = await this.shippingServices.getShippingDetails(userId);
    res.status(result.success ? 200 : 400).json(result);
  };

  updateShippingDetails = async (
    req: AuthenticatedRequest<{ shippingAddressId: string }, {}, Partial<ShippingDetails>>,
    res: Response,
    next: NextFunction,
  ) => {
    const { shippingAddressId } = req.params;
    const shippingData = req.body;
    const result = await this.shippingServices.updateShippingDetails(
      shippingAddressId,
      shippingData,
    );
    res.status(result.success ? 200 : 400).json(result);
  };

  deleteShippingDetails = async (
    req: AuthenticatedRequest<{ shippingAddressId: string }>,
    res: Response,
    next: NextFunction,
  ) => {
    const { shippingAddressId } = req.params;
    const result = await this.shippingServices.deleteShippingDetails(shippingAddressId);
    res.status(result.success ? 200 : 400).json(result);
  };
}
