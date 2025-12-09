import { PrismaClient } from '@prisma/client';

export class ReviewRepository {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async createReview(data: {
    productId: string;
    userId: string;
    rating: number;
    comment?: string;
  }) {
    return this.prisma.review.create({
      data,
    });
  }

  async getReviewsByProductId(productId: string) {
    return this.prisma.review.findMany({
      where: { productId },
      include: { user: true },
    });
  }

  async deleteReview(reviewId: string) {
    return this.prisma.review.delete({
      where: { id: reviewId },
    });
  }

  async updateReview(
    reviewId: string,
    data: {
      rating?: number;
      comment?: string;
    },
  ) {
    return this.prisma.review.update({
      where: { id: reviewId },
      data,
    });
  }

  async getReviewById(reviewId: string) {
    return this.prisma.review.findUnique({
      where: { id: reviewId },
      include: { user: true },
    });
  }
}
