import { PrismaClient } from '@prisma/client';
import { Router } from 'express';

import { PrismaService } from '../../../config/prisma.config';
import { auth } from '../../../middleware/auth.middleware';
import { validateRequest } from '../../../middleware/validation.middleware';

import { ShippingController } from '../controller/shipping.controller';
import { ShippingRepository } from '../repositories/shipping.repository';
import { ShippingDetailsSchema } from '../schema/shipping.schema';
import { ShippingServices } from '../services/shipping.services';

const prismaService = PrismaService.getInstance();
const prisma = prismaService.client;

const shippingRepository = new ShippingRepository(prisma);
const shippingServices = new ShippingServices(shippingRepository);
const shippingController = new ShippingController(shippingServices);
const router = Router();

router.get('/heartbeat', shippingController.heartbeat);
router.post(
  '/shipping-details',
  auth,
  validateRequest(ShippingDetailsSchema),
  shippingController.saveShippingDetails,
);
router.get('/shipping-details', auth, shippingController.getShippingDetails);
router.put('/shipping-details/:shippingAddressId', auth, shippingController.updateShippingDetails);
router.delete(
  '/shipping-details/:shippingAddressId',
  auth,
  shippingController.deleteShippingDetails,
);

export default router;
