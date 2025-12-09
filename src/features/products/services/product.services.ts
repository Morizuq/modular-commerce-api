import { unifiedResponse } from 'uni-response';

import { ProductRepository } from '../repositories/product.repository';
import { CreateProductInput, ProductQueryFilters } from '../types/product.types';

export class ProductService {
  private productRepository: ProductRepository;

  constructor(productRepository: ProductRepository) {
    this.productRepository = productRepository;
  }

  async heartbeat() {
    return unifiedResponse(true, 'Ok, From product service');
  }

  async createProduct(productInputObj: CreateProductInput) {
    const newProduct = await this.productRepository.createProduct(productInputObj);

    if (!newProduct) {
      return unifiedResponse(false, 'Failed to create product');
    }

    return unifiedResponse(true, 'Product created successfully', newProduct);
  }

  async updateProduct(productId: string, productInputObj: Partial<CreateProductInput>) {
    // First, check if the product exists
    const existingProduct = await this.productRepository.getProductById(productId);
    if (!existingProduct) {
      return unifiedResponse(false, 'Product not found');
    }
    const updatedProduct = await this.productRepository.updateProduct(productId, productInputObj);

    if (!updatedProduct) {
      return unifiedResponse(false, 'Failed to update product');
    }

    return unifiedResponse(true, 'Product updated successfully', updatedProduct);
  }

  async deleteProduct(productId: string) {
    // First, check if the product exists
    const existingProduct = await this.productRepository.getProductById(productId);
    if (!existingProduct) {
      return unifiedResponse(false, 'Product not found');
    }

    const deletedProduct = await this.productRepository.deleteProduct(productId);

    if (!deletedProduct) {
      return unifiedResponse(false, 'Failed to delete product');
    }

    return unifiedResponse(true, 'Product deleted successfully', deletedProduct);
  }

  async getProductById(productId: string) {
    const product = await this.productRepository.getProductById(productId);
    if (!product) {
      return unifiedResponse(false, 'Product not found');
    }

    return unifiedResponse(true, 'Product retrieved successfully', product);
  }

  async listProducts(filters: ProductQueryFilters) {
    const products = await this.productRepository.getProducts(filters);
    return unifiedResponse(true, 'Products retrieved successfully', products);
  }
}
