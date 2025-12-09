import { PrismaClient } from '@prisma/client/extension';

export class OrderRepository {
  private prisma: PrismaClient;
  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  // async createOrder(orderData: any) {
  //     const newOrder = await this.prisma.order.create({
  //         data: orderData,
  //     });
  //     return newOrder;
  // }

  async getOrderById(orderId: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: true,
      },
    });
    return order;
  }

  // For admin: list all orders
  async listOrders() {
    const orders = await this.prisma.order.findMany();
    return orders;
  }

  // For user: list orders by userId
  async listUserOrders(userId: string) {
    const orders = await this.prisma.order.findMany({
      where: { userId },
      include: {
        items: true,
        shippingAddress: true,
      },
    });
    return orders;
  }

  async updateOrder(
    orderId: string,
    updateData: {
      status?: string;
    },
  ) {
    const updatedOrder = await this.prisma.order.update({
      where: { id: orderId },
      data: updateData,
    });
    return updatedOrder;
  }

  async deleteOrder(orderId: string) {
    const deletedOrder = await this.prisma.order.delete({
      where: { id: orderId },
    });
    return deletedOrder;
  }
}
