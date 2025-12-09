import { Prisma, PrismaClient } from '@prisma/client';
import Stripe from 'stripe';
import { unifiedResponse } from 'uni-response';

import { env } from '../../../config/env-config';
import { CartService } from '../../../features/carts/services/cart.service';

type CartItemWithProduct = Prisma.CartItemGetPayload<{
  include: { product: true };
}>;

export class PaymentService {
  private stripe: Stripe;
  private prisma: PrismaClient;
  private cartService: CartService;
  constructor(stripeApiKey: string, prisma: PrismaClient, cartService: CartService) {
    this.stripe = new Stripe(stripeApiKey);
    this.prisma = prisma;
    this.cartService = cartService;
  }

  async heartbeat() {
    return unifiedResponse(true, 'Ok, From payment service');
  }

  async createCheckoutSession(
    userId: string,
    totalAmount: number,
    deliveryFee: number,
    deliveryOption: string,
    shippingDetailsId: string,
  ): Promise<any> {
    // Fetch cart items
    const cartResult = await this.cartService.verifyCartBeforeCheckout(userId);

    if (!cartResult.success || !cartResult.data) {
      return unifiedResponse(false, cartResult.message);
    }
    const cartItems = cartResult.data as CartItemWithProduct[];

    if (cartItems.length === 0) {
      return unifiedResponse(false, 'Cart is empty');
    }

    const amountInCents = Math.round(totalAmount * 100);

    const lineItems = [
      {
        price_data: {
          currency: 'gbp',
          product_data: {
            name: 'Bollymoon Checkout',
            description: 'Total amount including tax and shipping',
          },
          unit_amount: amountInCents,
        },
        quantity: 1,
      },
    ];

    // Create a record to track this checkout session
    const checkout = await this.prisma.orderCheckoutSession.create({
      data: {
        userId,
        amount: totalAmount,
        deliveryFee,
        deliveryOption,
        shippingAddressId: shippingDetailsId,
      },
    });

    try {
      const session = await this.stripe.checkout.sessions.create({
        mode: 'payment',
        payment_method_types: ['card'],
        success_url: env.FRONTEND_URL + '/success?session_id={CHECKOUT_SESSION_ID}',
        cancel_url: env.FRONTEND_URL + '/cancel',
        customer_email: undefined, // optional
        metadata: {
          userId,
          checkoutId: checkout.id,
        },
        line_items: lineItems,
      });

      // Update our checkout record with the Stripe session ID
      await this.prisma.orderCheckoutSession.update({
        where: { id: checkout.id },
        data: { stripeSessionId: session.id },
      });

      return unifiedResponse(true, 'Checkout session created', {
        sessionId: session.id,
        url: session.url,
      });
    } catch (error) {
      console.error('Error in createCheckoutSession:', error);
      return unifiedResponse(false, 'Failed to create checkout session');
    }
  }
}
