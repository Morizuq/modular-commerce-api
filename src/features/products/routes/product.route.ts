import { Router } from 'express';

import { PrismaService } from '../../../config/prisma.config';
import { auth, checkUserRole } from '../../../middleware/auth.middleware';
import { validateRequest } from '../../../middleware/validation.middleware';

import { ProductController } from '../controller/product.controller';
import { ProductRepository } from '../repositories/product.repository';
import { createProductSchema } from '../schema/product.schema';
import { ProductService } from '../services/product.services';

// Dependency injection
const prismaService = PrismaService.getInstance();
const prisma = prismaService.client; // Get the PrismaClient instance
const productRepository = new ProductRepository(prisma);
const productService = new ProductService(productRepository);
const productController = new ProductController(productService);

const router = Router();

router.get('/', productController.listProducts);
router.get('/heartbeat', productController.heartbeat);
router.post(
  '/',
  auth,
  checkUserRole(['admin']),
  validateRequest(createProductSchema),
  productController.createProduct,
);
router.put('/:productId', auth, checkUserRole(['admin']), productController.updateProduct);
router.delete('/:productId', auth, checkUserRole(['admin']), productController.deleteProduct);
router.get('/:productId', productController.getProductById);

export default router;
