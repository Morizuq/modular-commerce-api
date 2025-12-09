import { Router } from 'express';

import { PrismaService } from '../../../config/prisma.config';
import { auth } from '../../../middleware/auth.middleware';
import { validateRequest } from '../../../middleware/validation.middleware';

import { ReviewController } from '../controllers/review.controller';
import { ReviewRepository } from '../repositories/review.repository';
import { ReviewSchema } from '../schema/review.schema';
import { ReviewService } from '../services/review.services';

const prismaService = PrismaService.getInstance();
const prisma = prismaService.client;
const reviewRepository = new ReviewRepository(prisma);
const reviewService = new ReviewService(reviewRepository);
const reviewController = new ReviewController(reviewService);
const router = Router();

router.post('/', auth, validateRequest(ReviewSchema), reviewController.createReview);
router.get('/product/:productId', reviewController.getReviewsByProductId);
router.delete('/:reviewId', auth, reviewController.deleteReview);
router.put(
  '/:reviewId',
  auth,
  validateRequest(ReviewSchema.partial()),
  reviewController.updateReview,
);
router.get('/:reviewId', reviewController.getReviewById);

export default router;
