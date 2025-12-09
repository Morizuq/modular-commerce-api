import express from 'express';

import { PrismaService } from '@/config/prisma.config';
import { UploadService } from '@/features/upload/services/upload.service';
import { auth } from '@/middleware/auth.middleware';
import { validateRequest } from '@/middleware/validation.middleware';

import { CartController } from '../controller/cart.controller';
import { CartRepository } from '../repositories/cart.repository';
import { cartItemSchema } from '../schema/cart.schema';
import { CartService } from '../services/cart.service';

const prismaService = PrismaService.getInstance();
const prisma = prismaService.client;
const uploadService = new UploadService();
const cartRepository = new CartRepository(prisma);
const cartService = new CartService(cartRepository, prisma, uploadService);
const cartController = new CartController(cartService);

const router = express.Router();

router.get('/heartbeat', cartController.heartbeat);
router.post('/add', auth, validateRequest(cartItemSchema), cartController.addToCart);
router.patch('/decrement', auth, validateRequest(cartItemSchema), cartController.decrementFromCart);
router.patch(
  '/set-quantity',
  auth,
  validateRequest(cartItemSchema),
  cartController.setCartItemQuantity,
);
router.get('/', auth, cartController.getCart);
router.delete('/clear', auth, cartController.clearCart);

export default router;
