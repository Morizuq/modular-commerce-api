import { PrismaClient } from '@prisma/client';

import { ShippingDetails } from '../types/shipping.types';

export class ShippingRepository {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async saveShippingDetails(userId: string, shippingData: ShippingDetails) {
    return this.prisma.shippingAddress.create({
      data: { userId, ...shippingData },
    });
  }

  async getShippingDetails(userId: string) {
    return this.prisma.shippingAddress.findMany({
      where: { userId },
    });
  }

  async getShippingDetailById(shippingAddressId: string) {
    return this.prisma.shippingAddress.findUnique({
      where: { id: shippingAddressId },
    });
  }
  async updateShippingDetails(shippingAddressId: string, shippingData: Partial<ShippingDetails>) {
    return this.prisma.shippingAddress.update({
      where: { id: shippingAddressId },
      data: { ...shippingData },
    });
  }

  async deleteShippingDetails(shippingAddressId: string) {
    return this.prisma.shippingAddress.deleteMany({
      where: { id: shippingAddressId },
    });
  }
}
