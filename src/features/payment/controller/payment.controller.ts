import { NextFunction, Request, Response } from 'express';

import { AuthenticatedRequest } from '../../../types/authenticated.request.type';

import { PaymentService } from '../services/payment.service';
export class PaymentController {
  private paymentService: PaymentService;

  constructor(paymentService: PaymentService) {
    this.paymentService = paymentService;
  }

  heartbeat = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    const result = await this.paymentService.heartbeat();
    res.status(result.success ? 200 : 400).json(result);
  };

  createCheckoutSession = async (
    req: AuthenticatedRequest<
      {},
      {},
      {
        totalAmount: number;
        shippingDetailsId: string;
        deliveryFee: number;
        deliveryOption: string;
      }
    >,
    res: Response,
    next: NextFunction,
  ): Promise<any> => {
    try {
      const userId = req.userId;

      if (!userId) {
        res.status(401).json({ success: false, message: 'Unauthorized' });
        return;
      }

      const { totalAmount, deliveryFee, deliveryOption, shippingDetailsId } = req.body;

      const result = await this.paymentService.createCheckoutSession(
        userId,
        totalAmount,
        deliveryFee,
        deliveryOption,
        shippingDetailsId,
      );
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      // log error amd stack trace
      // console.error("Error in createCheckoutSession:", error);
      next(error);
    }
  };
}
