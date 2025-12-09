import { unifiedResponse } from 'uni-response';

import { ShippingRepository } from '../repositories/shipping.repository';
import { ShippingDetails } from '../types/shipping.types';

export class ShippingServices {
  private shippingRepository: ShippingRepository;

  constructor(shippingRepository: ShippingRepository) {
    this.shippingRepository = shippingRepository;
  }

  async heartbeat() {
    return unifiedResponse(true, 'Shipping service is operational');
  }

  async saveShippingDetails(userId: string, shippingData: ShippingDetails) {
    const result = await this.shippingRepository.saveShippingDetails(userId, shippingData);
    return unifiedResponse(true, 'Shipping details saved successfully', result);
  }

  async getShippingDetails(userId: string) {
    const result = await this.shippingRepository.getShippingDetails(userId);
    return unifiedResponse(true, 'Shipping details retrieved successfully', result);
  }

  async updateShippingDetails(shippingAddressId: string, shippingData: Partial<ShippingDetails>) {
    const existingDetail = await this.shippingRepository.getShippingDetailById(shippingAddressId);
    if (!existingDetail) {
      return unifiedResponse(false, 'Shipping detail not found');
    }
    const result = await this.shippingRepository.updateShippingDetails(
      shippingAddressId,
      shippingData,
    );
    return unifiedResponse(true, 'Shipping details updated successfully', result);
  }

  async deleteShippingDetails(shippingAddressId: string) {
    const result = await this.shippingRepository.deleteShippingDetails(shippingAddressId);
    return unifiedResponse(true, 'Shipping details deleted successfully', result);
  }
}
