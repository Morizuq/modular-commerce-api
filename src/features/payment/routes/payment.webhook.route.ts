import { Router } from 'express';
import express from 'express';

import { env } from '../../../config/env-config';
import { PrismaService } from '../../../config/prisma.config';

import { StripeWebhookHandler } from '../webhooks/stripe.webhook';

const prismaService = PrismaService.getInstance();
const prisma = prismaService.client;
const webhookHandler = new StripeWebhookHandler(prisma, env.STRIPE_SECRET_KEY!);

const router = Router();

router.post('/webhook/stripe', express.raw({ type: 'application/json' }), async (req, res) => {
  const result = await webhookHandler.handleEvent(req);
  res.status(result.success ? 200 : 400).send(result);
});

export default router;
