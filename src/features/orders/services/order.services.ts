import { unifiedResponse } from 'uni-response';

import { OrderRepository } from '../repositories/order.repository';
import { UpdateOrderInput } from '../types/order.types';

export class OrderServices {
  private orderRepository: OrderRepository;

  constructor(orderRepository: OrderRepository) {
    this.orderRepository = orderRepository;
  }

  async heartbeat() {
    return unifiedResponse(true, 'Ok, From order service');
  }

  // Order is created from the stripe webhook, so this method is commented out
  // async createOrder(orderData: any) {
  //     const newOrder = await this.orderRepository.createOrder(orderData);
  //     return unifiedResponse(true, 'Order created successfully', newOrder);
  // }

  async getOrderById(orderId: string) {
    const order = await this.orderRepository.getOrderById(orderId);

    if (!order) {
      return unifiedResponse(false, 'Order not found');
    }

    return unifiedResponse(true, 'Order retrieved successfully', order);
  }

  async listOrders() {
    const orders = await this.orderRepository.listOrders();
    return unifiedResponse(true, 'Orders retrieved successfully', orders);
  }

  async listUserOrders(userId: string) {
    const orders = await this.orderRepository.listUserOrders(userId);
    return unifiedResponse(true, 'User orders retrieved successfully', orders);
  }

  async updateOrder(orderId: string, updateData: UpdateOrderInput) {
    const existingOrder = await this.orderRepository.getOrderById(orderId);

    if (!existingOrder) {
      return unifiedResponse(false, 'Order not found');
    }
    const updatedOrder = await this.orderRepository.updateOrder(orderId, updateData);

    return unifiedResponse(true, 'Order updated successfully', updatedOrder);
  }

  async deleteOrder(orderId: string) {
    const existingOrder = await this.orderRepository.getOrderById(orderId);
    if (!existingOrder) {
      return unifiedResponse(false, 'Order not found');
    }
    await this.orderRepository.deleteOrder(orderId);
    return unifiedResponse(true, 'Order deleted successfully');
  }
}
