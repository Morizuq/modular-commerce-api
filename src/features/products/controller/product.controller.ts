import { NextFunction, Request, Response } from 'express';

import { ProductService } from '../services/product.services';
import { CreateProductInput, ProductQueryFilters } from '../types/product.types';

export class ProductController {
  private productService: ProductService;

  constructor(productService: ProductService) {
    this.productService = productService;
  }

  heartbeat = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.productService.heartbeat();
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  createProduct = async (
    req: Request<{}, {}, CreateProductInput>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const productInputObj = req.body;
      const result = await this.productService.createProduct(productInputObj);
      res.status(result.success ? 201 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  updateProduct = async (
    req: Request<{ productId: string }, {}, Partial<CreateProductInput>>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { productId } = req.params;
      const productInputObj = req.body;
      const result = await this.productService.updateProduct(productId, productInputObj);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  deleteProduct = async (
    req: Request<{ productId: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { productId } = req.params;
      const result = await this.productService.deleteProduct(productId);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  getProductById = async (
    req: Request<{ productId: string }>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const { productId } = req.params;
      const result = await this.productService.getProductById(productId);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };

  listProducts = async (
    req: Request<{}, {}, {}>,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const filters = req.query as unknown as ProductQueryFilters;
      const result = await this.productService.listProducts(filters);
      res.status(result.success ? 200 : 400).json(result);
    } catch (error) {
      next(error);
    }
  };
}
