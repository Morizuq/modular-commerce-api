import { unifiedResponse } from 'uni-response';

import { ReviewRepository } from '../repositories/review.repository';
import { ReviewInputType } from '../types/review.types';

export class ReviewService {
  private reviewRepository: ReviewRepository;
  constructor(reviewRepository: ReviewRepository) {
    this.reviewRepository = reviewRepository;
  }

  async createReview(data: ReviewInputType) {
    const newReview = await this.reviewRepository.createReview(data);
    return unifiedResponse(true, 'Review created successfully', newReview);
  }

  async getReviewsByProductId(productId: string) {
    const reviews = await this.reviewRepository.getReviewsByProductId(productId);
    return unifiedResponse(true, 'Reviews retrieved successfully', reviews);
  }

  async deleteReview(reviewId: string) {
    const existingReview = await this.reviewRepository.getReviewById(reviewId);
    if (!existingReview) {
      return unifiedResponse(false, 'Review not found');
    }
    await this.reviewRepository.deleteReview(reviewId);
    return unifiedResponse(true, 'Review deleted successfully');
  }

  async updateReview(reviewId: string, data: Partial<ReviewInputType>) {
    const existingReview = await this.reviewRepository.getReviewById(reviewId);
    if (!existingReview) {
      return unifiedResponse(false, 'Review not found');
    }
    const updatedReview = await this.reviewRepository.updateReview(reviewId, data);
    return unifiedResponse(true, 'Review updated successfully', updatedReview);
  }

  async getReviewById(reviewId: string) {
    const review = await this.reviewRepository.getReviewById(reviewId);
    if (!review) {
      return unifiedResponse(false, 'Review not found');
    }
    return unifiedResponse(true, 'Review retrieved successfully', review);
  }
}
