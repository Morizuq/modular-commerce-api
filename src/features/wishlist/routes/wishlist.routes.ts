import { Router } from 'express';

import { PrismaService } from '../../../config/prisma.config';
import { auth } from '../../../middleware/auth.middleware';

import { WishlistController } from '../controllers/wishlist.controller';
import { WishlistRepository } from '../repositories/wishlist.repository';
import { WishlistService } from '../services/wishlist.services';

// Dependency Injection Setup
const prismaService = PrismaService.getInstance();
const prisma = prismaService.client;
const wishlistRepository = new WishlistRepository(prisma);
const wishlistService = new WishlistService(wishlistRepository);
const wishlistController = new WishlistController(wishlistService);
const router = Router();

// Routes
router.get('/heartbeat', wishlistController.heartbeat);
router.get('/', auth, wishlistController.getWishlistByUserId);
router.post('/:productId', auth, wishlistController.addWishlistItem);
router.delete('/:productId', auth, wishlistController.removeWishlistItem);
router.delete('/', auth, wishlistController.clearWishlist);

export default router;
