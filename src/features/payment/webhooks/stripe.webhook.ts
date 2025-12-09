import { PrismaClient } from '@prisma/client';
import { Request } from 'express';
import Stripe from 'stripe';
import { unifiedResponse } from 'uni-response';

import { env } from '../../../config/env-config';

export class StripeWebhookHandler {
  private prismaClient: PrismaClient;
  private stripe: Stripe;

  constructor(prismaClient: PrismaClient, stripeApiKey: string) {
    this.prismaClient = prismaClient;
    this.stripe = new Stripe(stripeApiKey);
  }

  async handleEvent(req: Request): Promise<any> {
    const sig = req.headers['stripe-signature'];

    let event: Stripe.Event;
    try {
      event = this.stripe.webhooks.constructEvent(req.body, sig!, env.STRIPE_WEBHOOK_SECRET!);
    } catch (error) {
      return unifiedResponse(false, `Webhook Error: ${(error as Error).message}`);
    }

    switch (event.type) {
      case 'checkout.session.completed':
        return this.handleCheckoutSuccess(event.data.object);
      // default:
      //     console.log(`Unhandled event type ${event.type}`);
      //     return;
    }

    return unifiedResponse(true, 'Event handled successfully');
  }

  private async handleCheckoutSuccess(session: Stripe.Checkout.Session) {
    const checkoutId = session.metadata?.checkoutId;
    const userId = session.metadata?.userId;

    if (!checkoutId || !userId) {
      return unifiedResponse(false, 'Missing metadata');
    }

    // Load presaved checkout record
    const checkout = await this.prismaClient.orderCheckoutSession.findUnique({
      where: { id: checkoutId },
    });

    if (!checkout) {
      return unifiedResponse(false, 'Checkout session not found');
    }

    // 1. Load cart again, defensive
    const cartItems = await this.prismaClient.cartItem.findMany({
      where: { userId },
      include: { product: true, spec: true, color: true },
    });

    if (cartItems.length === 0) {
      // Either tampered cart or race condition
      return unifiedResponse(false, 'Cart is empty on checkout completion');
    }

    // 2. Execute atomic order + stock decrement
    await this.prismaClient.$transaction(async tx => {
      const subtotal = cartItems.reduce(
        (a, b) => a + (b.spec?.discountPrice ?? b.spec.originalPrice) * b.quantity,
        0,
      );
      const orderTotal = checkout.amount;
      // Create order
      const order = await tx.order.create({
        data: {
          userId,
          status: 'PAID',
          subtotal,
          orderTotal,
          deliveryFee: checkout.deliveryFee,
          deliveryOption: checkout.deliveryOption,
          shippingAddressId: checkout.shippingAddressId,
          items: {
            create: cartItems.map(item => ({
              productName: item.product.name,
              productImage: item.product.images[0],
              category: item.product.category,
              price:
                item.spec?.discountPrice ??
                item.spec?.originalPrice ??
                item.product.originalPriceMin ??
                0,
              quantity: item.quantity,
              product: {
                connect: { id: item.productId },
              },
            })),
          },
          history: {
            create: {
              status: 'PAID',
            },
          },
        },
      });

      // Decrement product stock
      for (const item of cartItems) {
        await tx.productColor.update({
          where: { id: item.colorId },
          data: {
            quantity: { decrement: item.quantity },
          },
        });

        await tx.product.update({
          where: { id: item.productId },
          data: {
            stock: { decrement: item.quantity },
          },
        });
      }

      // Clear Cart
      await tx.cartItem.deleteMany({
        where: { userId },
      });

      return order;
    });

    return unifiedResponse(true, 'Order created and stock updated successfully');
  }
}
