import express, { Router } from 'express';

import { env } from '../../../config/env-config';
import { PrismaService } from '../../../config/prisma.config';
import { CartRepository } from '../../../features/carts/repositories/cart.repository';
import { CartService } from '../../../features/carts/services/cart.service';
import { UploadService } from '../../../features/upload/services/upload.service';
import { auth } from '../../../middleware/auth.middleware';
import { validateRequest } from '../../../middleware/validation.middleware';

import { PaymentController } from '../controller/payment.controller';
import { paymentSchema } from '../schema/payment.schema';
import { PaymentService } from '../services/payment.service';

// Dependency Injection Setup
const prismaService = PrismaService.getInstance();
const prisma = prismaService.client;
const uploadService = new UploadService();
const cartRepository = new CartRepository(prisma);
const cartService = new CartService(cartRepository, prisma, uploadService);
const paymentService = new PaymentService(env.STRIPE_SECRET_KEY || '', prisma, cartService);
const paymentController = new PaymentController(paymentService);
const router = Router();

// Routes
router.get('/heartbeat', paymentController.heartbeat);
router.post(
  '/create-checkout-session',
  auth,
  validateRequest(paymentSchema),
  paymentController.createCheckoutSession,
);

export default router;
