import { NextFunction, Request, Response } from 'express';

import { AuthenticatedRequest } from '../../../types/authenticated.request.type';

import { ReviewService } from '../services/review.services';
import { ReviewInputType } from '../types/review.types';

export class ReviewController {
  private reviewService: ReviewService;

  constructor(reviewService: ReviewService) {
    this.reviewService = reviewService;
  }

  createReview = async (
    req: AuthenticatedRequest<{}, {}, ReviewInputType>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const userId = req.userId!;
      const reviewData = req.body;
      const dataWithUser = { ...reviewData, userId };
      const result = await this.reviewService.createReview(dataWithUser);
      res.status(result.success ? 201 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  getReviewsByProductId = async (
    req: Request<{ productId: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { productId } = req.params;
      const result = await this.reviewService.getReviewsByProductId(productId);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  deleteReview = async (
    req: Request<{ reviewId: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { reviewId } = req.params;
      const result = await this.reviewService.deleteReview(reviewId);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  updateReview = async (
    req: Request<{ reviewId: string }, {}, Partial<ReviewInputType>>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { reviewId } = req.params;
      const reviewData = req.body;
      const result = await this.reviewService.updateReview(reviewId, reviewData);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  getReviewById = async (
    req: Request<{ reviewId: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { reviewId } = req.params;
      const result = await this.reviewService.getReviewById(reviewId);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };
}
