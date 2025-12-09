import cors from 'cors';
import express, { Application, Request, Response } from 'express';
import helmet from 'helmet';

import { env } from './config/env-config';
import cartRoutes from './features/carts/routes/cart.route';
import orderRoute from './features/orders/routes/order.route';
import paymentRoute from './features/payment/routes/payment.route';
import stripeWebhookRoute from './features/payment/routes/payment.webhook.route';
import productRoutes from './features/products/routes/product.route';
import reviewRoute from './features/review/routes/review.route';
import shippingRoute from './features/shipping_details/routes/shipping.routes';
import uploadRoutes from './features/upload/routes/upload.routes';
import userRoutes from './features/user/routes/user.routes';
import contactRoutes from './features/contact_us/routes/contact.routes';
import wishlistRoute from './features/wishlist/routes/wishlist.routes';
import { apiErrorHandler, unmatchedRoutes } from './middleware/api-error.middleware';
import { loggerMiddleware, pinoLogger } from './middleware/pino-logger';
// import morgan from 'morgan';
import { hostWhitelist, rateLimiter } from './middleware/security.middleware';

const app: Application = express();

app.use('/v1/payments/', stripeWebhookRoute);

//  "prebuild": "npm run lint && npm run format && npm run test:ci",
// Security middleware
// app.use(hostWhitelist);
app.use(rateLimiter);
app.use(helmet());

// Global Middlewares
app.use(express.json());
app.use(cors()); // Enables CORS

// TODO: logger
app.use(loggerMiddleware);
app.use(pinoLogger);
// if (process.env.NODE_ENV === 'development') app.use(morgan('dev'));

const allowedURLs = env.WHITE_LIST_URLS || [];

app.get('/', (req: Request, res: Response): void => {
  res.json('Hello World! Welcome to Bollymoon API');
  return;
});

app.get('/heartbeat', (req: Request, res: Response): void => {
  req.log.info('Heartbeat ok');
  res.send('ok');
  return;
});

// API Routes
app.use('/v1/users', userRoutes);
app.use('/v1/products', productRoutes);
app.use('/v1/uploads', uploadRoutes);
app.use('/v1/carts', cartRoutes);
app.use('/v1/payments', paymentRoute);
app.use('/v1/orders', orderRoute);
app.use('/v1/reviews', reviewRoute);
app.use('/v1/shipping', shippingRoute);
app.use('/v1/wishlist', wishlistRoute);
app.use('/v1/contact-us', contactRoutes);
// Error Handling Middleware (Optional)
// For prisma error and other error
app.use(apiErrorHandler);

// Middleware for handling unmatched routes
app.use(unmatchedRoutes);

export { app };
