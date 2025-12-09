import { Router } from 'express';

import { PrismaService } from '../../../config/prisma.config';
import { auth, checkUserRole } from '../../../middleware/auth.middleware';
import { validateRequest } from '../../../middleware/validation.middleware';

import { OrderController } from '../controllers/order.controller';
import { OrderRepository } from '../repositories/order.repository';
import { UpdateOrderSchema } from '../schema/order.schema';
import { OrderServices } from '../services/order.services';

const prismaService = PrismaService.getInstance();
const prisma = prismaService.client;
const orderRepository = new OrderRepository(prisma);
const orderServices = new OrderServices(orderRepository);
const orderController = new OrderController(orderServices);

const router = Router();
router.get('/heartbeat', orderController.heartbeat);

// admin-specific routes
router.get('/user/:userId', auth, checkUserRole(['admin']), orderController.listUserOrders);
router.get('/', auth, checkUserRole(['admin']), orderController.listOrders);
router.put(
  '/:orderId',
  auth,
  checkUserRole(['admin']),
  validateRequest(UpdateOrderSchema),
  orderController.updateOrder,
);
// router.delete('/:orderId', auth, checkUserRole(['admin']), orderController.deleteOrder);

// user routes
// router.post('/', orderController.createOrder);
router.get('/my-orders', auth, orderController.listMyOrders);

router.get('/get/:orderId', auth, orderController.getOrderById);

export default router;
