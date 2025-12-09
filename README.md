# 🚀 Modular Commerce API

[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-lightgrey.svg)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6.x-2D3748.svg)](https://www.prisma.io/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A production-ready e-commerce backend API built with Node.js, Express, TypeScript, and Prisma ORM. This API powers a modern e-commerce platform with features including user authentication, product management, shopping cart, payment processing via Stripe, order management, reviews, and more.

The project follows clean architecture principles with a feature-based modular structure, ensuring scalability, maintainability, and ease of onboarding for new developers.

## ⚡ Quick Start

```bash
# Clone the repository
git clone https://github.com/Morizuq/modular-commerce-api.git
cd modular-commerce-api

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Set up database
npx prisma generate
npx prisma migrate deploy

# Start development server
npm run dev
```

The API will be running at `http://localhost:5000`

## 📋 Table of Contents

- [Quick Start](#-quick-start)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-clean-architecture--feature-based-structure)
- [Getting Started](#-getting-started)
- [API Documentation](#-api-documentation)
- [Environment Variables](#-environment-variables)
- [Database Schema](#-database-schema)
- [Development Guide](#-development-guide)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [FAQ](#-faq)
- [Contributing](#-contributing)

## ✨ Features

### 🛒 E-Commerce Features
- **User Management**: Registration, login, Google OAuth, password reset, profile management
- **Product Management**: CRUD operations for products with images, specs, colors, and inventory
- **Shopping Cart**: Add/remove items, update quantities, persistent cart
- **Wishlist**: Save favorite products for later
- **Order Management**: Create orders, track status, order history
- **Payment Processing**: Stripe integration for secure payments
- **Reviews & Ratings**: Product reviews with star ratings
- **Shipping Details**: Manage multiple shipping addresses
- **Contact Us**: Customer support messaging system

### 🛠️ Core Technical Features
- ✅ **TypeScript** – Fully typed backend for maintainability
- ✅ **Express.js** – Lightweight and fast web framework
- ✅ **Prisma ORM** – Type-safe database interactions with PostgreSQL
- ✅ **JWT Authentication** – Secure token-based authentication
- ✅ **Google OAuth** – Social authentication integration
- ✅ **Stripe Payments** – Complete payment processing with webhooks
- ✅ **Cloudinary** – Image upload and management
- ✅ **Email Service** – SMTP-based email notifications (password reset, contact forms)

### 🎯 Development & Code Quality
- ✅ **Feature-Based Architecture** – Modular structure with separated concerns
- ✅ **Clean Architecture** – Framework-agnostic business logic
- ✅ **ESLint + Prettier** – Code linting and formatting
- ✅ **Zod Validation** – Runtime type-safe validation for requests and environment
- ✅ **Vitest** – Unit and integration testing
- ✅ **Husky + Lint-Staged** – Pre-commit hooks for code quality

### 🔐 Security & Performance
- ✅ **Helmet** – Security headers protection
- ✅ **Rate Limiting** – API request throttling
- ✅ **CORS** – Configurable cross-origin resource sharing
- ✅ **Bcrypt** – Password hashing
- ✅ **Graceful Shutdown** – Proper cleanup of connections
- ✅ **Pino Logger** – Fast and structured logging

### ⚡ API Features
- ✅ **RESTful API** – Standard HTTP methods and status codes
- ✅ **Unified Response Structure** – Consistent API responses using [uni-response](https://github.com/sushantrahate/uni-response)
- ✅ **Error Handling** – Centralized error handling with Prisma error support
- ✅ **Request Validation** – Automatic validation middleware

## 🔧 Tech Stack

**Backend Framework**
- Node.js (v20+)
- Express.js 4.x
- TypeScript 5.x

**Database & ORM**
- PostgreSQL
- Prisma ORM 6.x

**Authentication & Security**
- JWT (jsonwebtoken)
- Bcrypt
- Google OAuth (google-auth-library)
- Helmet
- express-rate-limit

**Payment & File Storage**
- Stripe
- Cloudinary
- Multer

**Email**
- Nodemailer

**Validation & Utilities**
- Zod
- uni-response

**Logging**
- Pino
- Pino-http
- Pino-pretty

**Testing**
- Vitest
- Supertest

**Code Quality**
- ESLint
- Prettier
- Husky
- Lint-staged

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v20 or higher)
- **npm** or **yarn**
- **PostgreSQL** database
- **Stripe account** (for payment processing)
- **Cloudinary account** (for image uploads)
- **Google OAuth credentials** (optional, for Google login)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Morizuq/modular-commerce-api.git
cd modular-commerce-api
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory (copy from `.env.example` if available):

```env
# Server Configuration
NODE_ENV=development
PORT=5000
LOG_LEVEL=info

# Database
DATABASE_URL="postgresql://username:password@localhost:5432/modular_commerce_db"

# JWT
JWT_SECRET=your-super-secret-jwt-key-at-least-32-characters-long

# CORS
WHITE_LIST_URLS=http://localhost:3000,http://localhost:5173

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend
FRONTEND_URL=http://localhost:3000

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id

# SMTP Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
SMTP_FROM=noreply@xyz.com
CONTACT_US_EMAIL=support@xyz.com
```

4. **Set up the database**

Run Prisma migrations to create database tables:
```bash
npx prisma generate
npx prisma migrate deploy
```

5. **Seed the database (optional)**
```bash
npx prisma db seed
```

6. **Start the development server**
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

### Available Scripts

```bash
# Development
npm run dev          # Start development server with hot reload

# Building
npm run build        # Compile TypeScript to JavaScript

# Production
npm start            # Run production server

# Testing
npm test             # Run tests with Vitest
npm run test:ci      # Run tests in CI mode (no watch)

# Code Quality
npm run lint         # Lint code with ESLint
npm run lint:fix     # Fix ESLint issues automatically
npm run format       # Format code with Prettier
```

## 📚 API Documentation

Base URL: `http://localhost:5000/v1`

### Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### API Endpoints Overview

#### 🔐 User Authentication (`/v1/users`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register` | No | Register new user |
| POST | `/login` | No | Login with email/password |
| POST | `/google-auth` | No | Login with Google OAuth |
| POST | `/forgot-password` | No | Request password reset |
| POST | `/reset-password` | No | Reset password with token |
| PUT | `/change-password` | Yes | Change user password |
| PUT | `/profile` | Yes | Update user profile |
| GET | `/profile` | Yes | Get user profile |
| POST | `/create-admin` | No | Create admin user |

#### 🛍️ Products (`/v1/products`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | No | List all products (with filters) |
| GET | `/:productId` | No | Get product by ID |
| POST | `/` | Admin | Create new product |
| PUT | `/:productId` | Admin | Update product |
| DELETE | `/:productId` | Admin | Delete product |

#### 🛒 Shopping Cart (`/v1/carts`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | Yes | Get user's cart |
| POST | `/add` | Yes | Add item to cart |
| PATCH | `/decrement` | Yes | Decrease item quantity |
| PATCH | `/set-quantity` | Yes | Set specific quantity |
| DELETE | `/clear` | Yes | Clear entire cart |

#### ❤️ Wishlist (`/v1/wishlist`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/` | Yes | Get user's wishlist |
| POST | `/:productId` | Yes | Add product to wishlist |
| DELETE | `/:productId` | Yes | Remove from wishlist |
| DELETE | `/` | Yes | Clear wishlist |

#### 📦 Orders (`/v1/orders`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/my-orders` | Yes | Get current user's orders |
| GET | `/get/:orderId` | Yes | Get order details |
| GET | `/` | Admin | List all orders |
| GET | `/user/:userId` | Admin | Get user's orders |
| PUT | `/:orderId` | Admin | Update order status |

#### 💳 Payments (`/v1/payments`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/create-checkout-session` | Yes | Create Stripe checkout session |
| POST | `/webhook` | No | Stripe webhook handler |

#### ⭐ Reviews (`/v1/reviews`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/product/:productId` | No | Get product reviews |
| GET | `/:reviewId` | No | Get review by ID |
| POST | `/` | Yes | Create review |
| PUT | `/:reviewId` | Yes | Update review |
| DELETE | `/:reviewId` | Yes | Delete review |

#### 📍 Shipping Details (`/v1/shipping`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/shipping-details` | Yes | Get user's addresses |
| POST | `/shipping-details` | Yes | Add shipping address |
| PUT | `/shipping-details/:shippingAddressId` | Yes | Update address |
| DELETE | `/shipping-details/:shippingAddressId` | Yes | Delete address |

#### 📤 File Upload (`/v1/uploads`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/upload` | Yes | Upload files to Cloudinary |

#### 📧 Contact (`/v1/contact-us`)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/contact` | No | Send contact message |

### Example Requests

#### Register User
```bash
POST /v1/users/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

#### Login
```bash
POST /v1/users/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

#### Create Product (Admin)
```bash
POST /v1/products
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "Product Name",
  "description": "Product description",
  "category": "Category",
  "subcategory": "Subcategory",
  "collection": "Collection",
  "originalPriceMin": 100.00,
  "originalPriceMax": 150.00,
  "discountPriceMin": 80.00,
  "discountPriceMax": 120.00,
  "stock": 50,
  "images": ["https://image-url-1.com", "https://image-url-2.com"]
}
```

#### Add to Cart
```bash
POST /v1/carts/add
Authorization: Bearer <user-token>
Content-Type: application/json

{
  "productId": "product-uuid",
  "specId": "spec-uuid",
  "colorId": "color-uuid",
  "quantity": 1
}
```

#### Create Checkout Session
```bash
POST /v1/payments/create-checkout-session
Authorization: Bearer <user-token>
Content-Type: application/json

{
  "shippingAddressId": "address-uuid",
  "deliveryOption": "standard",
  "deliveryFee": 10.00
}
```

## 🔑 Environment Variables

Detailed breakdown of required environment variables:

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NODE_ENV` | Yes | Environment mode | `development` / `production` |
| `PORT` | Yes | Server port | `5000` |
| `LOG_LEVEL` | No | Logging level | `info` / `debug` / `error` |
| `DATABASE_URL` | Yes | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/db` |
| `JWT_SECRET` | Yes | Secret for JWT signing (min 32 chars) | `your-secret-key-at-least-32-characters` |
| `WHITE_LIST_URLS` | Yes | Comma-separated allowed origins | `http://localhost:3000,https://app.com` |
| `STRIPE_SECRET_KEY` | Yes | Stripe API secret key | `sk_test_...` |
| `STRIPE_WEBHOOK_SECRET` | Yes | Stripe webhook signing secret | `whsec_...` |
| `CLOUDINARY_CLOUD_NAME` | Yes | Cloudinary cloud name | `your-cloud-name` |
| `CLOUDINARY_API_KEY` | Yes | Cloudinary API key | `123456789012345` |
| `CLOUDINARY_API_SECRET` | Yes | Cloudinary API secret | `your-api-secret` |
| `FRONTEND_URL` | Yes | Frontend application URL | `http://localhost:3000` |
| `GOOGLE_CLIENT_ID` | Yes | Google OAuth client ID | `xxx.apps.googleusercontent.com` |
| `SMTP_HOST` | Yes | SMTP server host | `smtp.gmail.com` |
| `SMTP_PORT` | Yes | SMTP server port | `587` |
| `SMTP_SECURE` | No | Use TLS | `false` / `true` |
| `SMTP_USER` | Yes | SMTP username | `your-email@gmail.com` |
| `SMTP_PASS` | Yes | SMTP password | `your-app-password` |
| `SMTP_FROM` | Yes | Default from email | `noreply@xyz.com` |
| `CONTACT_US_EMAIL` | Yes | Contact form recipient | `support@xyz.com` |

## 🗄️ Database Schema

The database uses PostgreSQL with Prisma ORM. Key models include:

### Core Models

- **User**: User accounts with authentication
- **Product**: Product catalog with specs and colors
- **ProductSpec**: Product variations (size, price)
- **ProductColor**: Available colors per spec
- **CartItem**: Shopping cart items
- **Favorite/Wishlist**: User wishlists
- **Order**: Order records
- **OrderItem**: Individual order items
- **OrderStatusHistory**: Order status tracking
- **Review**: Product reviews and ratings
- **ShippingAddress**: User shipping addresses
- **ContactMessage**: Contact form submissions
- **PasswordResetToken**: Password reset tokens
- **Roles**: User roles (admin, user)
- **OrderCheckoutSession**: Checkout session data

### Key Relationships

- Users have many: Orders, CartItems, Favorites, Reviews, ShippingAddresses
- Products have many: CartItems, OrderItems, Reviews, ProductSpecs
- ProductSpecs have many: ProductColors
- Orders have many: OrderItems, OrderStatusHistory

To view the complete schema:
```bash
cat prisma/schema.prisma
```

To visualize the database:
```bash
npx prisma studio
```

## 🛠️ Clean Architecture & Feature-Based Structure

### 📊 Request Flow Diagram

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │ HTTP Request
       ▼
┌─────────────────────────────────────────┐
│           Middleware Layer              │
│  (Auth, Validation, Rate Limit, etc.)   │
└──────────────────┬──────────────────────┘
                   │
                   ▼
           ┌───────────────┐
           │  Controller   │ ◄── Express-dependent
           │  (HTTP Layer) │     Handles req/res
           └───────┬───────┘
                   │
                   ▼
           ┌───────────────┐
           │    Service    │ ◄── Framework-agnostic
           │ (Business     │     Core business logic
           │     Logic)    │     Reusable anywhere
           └───────┬───────┘
                   │
                   ▼
           ┌───────────────┐
           │  Repository   │ ◄── Prisma-dependent
           │ (Data Access) │     Database queries
           └───────┬───────┘
                   │
                   ▼
           ┌───────────────┐
           │   Database    │
           │  (PostgreSQL) │
           └───────────────┘
```

**Key Benefits:**
- 🔄 **Flexibility**: Switch Express to Fastify/NestJS by changing only controllers
- 🧪 **Testability**: Test business logic without HTTP or database dependencies
- 🔧 **Maintainability**: Clear separation of concerns
- 📦 **Reusability**: Services can be used in CLI tools, workers, or GraphQL APIs

### 📌 Clean Architecture & Framework-Agnostic Design

This project follows a feature-based modular structure, where each feature (e.g., user) has its own isolated folder containing everything related to that feature.

📂 Project Structure:

```bash
src/
│── config/         # Configuration (e.g., environment variables, Prisma, security)
│── constants/      # Shared constants (messages, enums, etc.)
│── features/       # Feature-based modular structure
│   ├── user/       # User feature module
│   │   ├── __tests__/      # Unit tests (vitest)
│   │   ├── controllers/    # Handles HTTP requests (Express-dependent)
│   │   ├── repositories/   # Database interactions (Prisma-dependent)
│   │   ├── routes/         # Express API routes (Express-dependent)
│   │   ├── schemas/        # Zod validation schemas (Framework-agnostic)
│   │   ├── services/       # Business logic (Completely framework-independent)
│   │   ├── types/          # TypeScript interfaces & types
│── middleware/      # Global Express middlewares
│── utils/           # Helper functions
│── app.ts           # Express app setup
│── server.ts        # Entry point
```
### 📌 Layer-by-Layer Breakdown

### 1️⃣ Feature Modules (e.g., user/)

Each feature is self-contained, meaning everything related to "users" is inside `features/user/`

🎯 Benefit:\
💡 You can easily add or remove features without affecting other parts of the app.

🔹 **No Cluttering, Even as the Project Grows Large –** The feature-based structure ensures that related files stay together, preventing scattered code.\
🔹 **Everything in One Place –** Developers can find all logic related to a feature (controllers, services, repositories, schemas) in a single folder, reducing confusion.\
🔹 **No Ambiguity in Large Systems –** Since each feature is self-contained, developers always know which controller, service, or repository to use, making onboarding and scaling easier.\
🔹 **Scalability & Maintainability –** Adding a new feature means simply creating a new folder under features/, without modifying unrelated parts of the app.

### 2️⃣ Controllers (controllers/)

✅ Handles HTTP requests and responses\
✅ Calls the service layer for business logic\
✅ Only responsible for Express-specific logic

📄 Example: user.controller.ts

```ts
import { Request, Response } from "express";
import { UserService } from "../services/user.service";

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  async getUsers(req: Request, res: Response) {
    const users = await this.userService.getAllUsers();
    res.json({ success: true, data: users });
  }
}
```

### 🛠️ Why This Structure?\

Express-specific logic stays here (e.g., req, res)\
Business logic is in the service layer (so it’s framework-agnostic)

🎯 Benefit:\
💡 Can switch from Express to Fastify/NestJS by just changing the controllers.

### 3️⃣ Services (services/)

✅ Contains core business logic\
✅ Does NOT depend on Express or Prisma\
✅ Interacts with repositories for data retrieval\

📄 Example: user.service.ts

```ts
import { UserRepository } from "../repositories/user.repository";

export class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async getAllUsers() {
    return await this.userRepository.getUsers();
  }
}
```

### 🛠️ Why This Structure?

- No dependency on Express or HTTP requests
- Calls repository for database access

🎯 Benefit:\
💡 Can be reused in a CLI app, background worker, or GraphQL API without changes.


### 4️⃣ Repositories (repositories/)

✅ Handles all database queries\
✅ Uses Prisma (or any ORM, easily replaceable)\
✅ Interacts only with services/, never controllers

📄 Example: user.repository.ts

```ts
import { prisma } from "@/config/prisma.config";

export class UserRepository {
  async getUsers() {
    return await prisma.user.findMany();
  }
}
```

### 🛠️ Why This Structure?

- Keeps database logic separate from business logic
- Easy to swap Prisma for another ORM (e.g., Drizzle, TypeORM)

🎯 Benefit:\
💡 Can change the database or ORM without affecting services/controllers.

### 5️⃣ Routes (routes/)

✅ Defines API endpoints\
✅ Maps controllers to Express routes

📄 Example: user.routes.ts

```ts
import { Router } from "express";
import { UserController } from "../controllers/user.controller";

const router = Router();
const userController = new UserController();

router.get("/", (req, res) => userController.getUsers(req, res));

export default router;
```

### 🛠️ Why This Structure?

- Controllers are injected into routes for better testability
- Only Express-dependent part is here

🎯 Benefit:\
💡 Can switch to NestJS, Fastify, or Hono by only changing routes & controllers.

### 6️⃣ Validation Schemas (schemas/)

✅ Uses Zod for request validation
✅ Completely framework-independent

📄 Example: user.schema.ts

```ts
import { z } from "zod";

export const createUserSchema = z.object({
  email: z.string().email(),
  name: z.string().optional(),
});
```

### 🛠️ Why This Structure?

- Schemas don’t depend on Express, so they can be used anywhere
- Validation logic is reusable (can be used in GraphQL, CLI, or workers)
- 
🎯 Benefit:\
💡 Easier to enforce validation rules across different application layers.

### 🛠️ Final Benefits Summary
<table>
  <thead>
    <tr>
      <th>Layer</th>
      <th>Purpose</th>
      <th>Benefit</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Controllers</strong></td>
      <td>Handle HTTP requests</td>
      <td>Framework-dependent, easily replaceable</td>
    </tr>
    <tr>
      <td><strong>Services</strong></td>
      <td>Business logic</td>
      <td>Framework-agnostic, reusable anywhere</td>
    </tr>
    <tr>
      <td><strong>Repositories</strong></td>
      <td>Database interactions</td>
      <td>Can switch ORM (Prisma, TypeORM, Drizzle)</td>
    </tr>
    <tr>
      <td><strong>Routes</strong></td>
      <td>Maps controllers to APIs</td>
      <td>Only responsible for Express routing</td>
    </tr>
    <tr>
      <td><strong>Schemas</strong></td>
      <td>Data validation</td>
      <td>Reusable validation logic across app</td>
    </tr>
  </tbody>
</table>

## 📖 Development Guide

### Project Structure Deep Dive

Understanding the codebase organization:

```
modular-commerce-api/
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── migrations/            # Database migrations
│   └── seed.ts               # Database seeding script
├── src/
│   ├── config/               # Configuration files
│   │   ├── env-config.ts    # Environment variables
│   │   ├── env-schema.ts    # Env validation schema
│   │   └── prisma.config.ts # Prisma client setup
│   ├── constants/            # App-wide constants
│   │   └── messages.ts      # Error/success messages
│   ├── features/             # Feature modules
│   │   ├── user/
│   │   │   ├── __tests__/   # Unit tests
│   │   │   ├── controllers/ # HTTP handlers
│   │   │   ├── repositories/# Data access layer
│   │   │   ├── routes/      # API routes
│   │   │   ├── schemas/     # Validation schemas
│   │   │   ├── services/    # Business logic
│   │   │   └── types/       # TypeScript types
│   │   ├── products/
│   │   ├── carts/
│   │   ├── orders/
│   │   ├── payment/
│   │   ├── review/
│   │   ├── wishlist/
│   │   ├── shipping_details/
│   │   ├── upload/
│   │   └── contact_us/
│   ├── middleware/           # Express middleware
│   │   ├── auth.middleware.ts
│   │   ├── validation.middleware.ts
│   │   ├── api-error.middleware.ts
│   │   ├── security.middleware.ts
│   │   └── pino-logger.ts
│   ├── utils/               # Utility functions
│   │   └── generate-token.util.ts
│   ├── types/               # Global types
│   │   └── authenticated.request.type.ts
│   ├── app.ts               # Express app setup
│   └── server.ts            # Entry point
├── package.json
├── tsconfig.json
└── README.md
```

### Adding a New Feature

To add a new feature (e.g., "notifications"), follow these steps:

1. **Create feature folder structure**
```bash
mkdir -p src/features/notifications/{controllers,repositories,routes,schemas,services,types,__tests__}
```

2. **Define types** (`types/notification.type.ts`)
```typescript
export interface Notification {
  id: string;
  userId: string;
  message: string;
  read: boolean;
  createdAt: Date;
}
```

3. **Create validation schema** (`schemas/notification.schema.ts`)
```typescript
import { z } from 'zod';

export const createNotificationSchema = z.object({
  userId: z.string().uuid(),
  message: z.string().min(1).max(500),
});
```

4. **Create repository** (`repositories/notification.repository.ts`)
```typescript
import { PrismaClient } from '@prisma/client';

export class NotificationRepository {
  constructor(private prisma: PrismaClient) {}

  async create(data: any) {
    return this.prisma.notification.create({ data });
  }

  async findByUserId(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
```

5. **Create service** (`services/notification.service.ts`)
```typescript
import { NotificationRepository } from '../repositories/notification.repository';

export class NotificationService {
  constructor(private repository: NotificationRepository) {}

  async createNotification(userId: string, message: string) {
    return this.repository.create({ userId, message, read: false });
  }

  async getUserNotifications(userId: string) {
    return this.repository.findByUserId(userId);
  }
}
```

6. **Create controller** (`controllers/notification.controller.ts`)
```typescript
import { Request, Response } from 'express';
import { NotificationService } from '../services/notification.service';

export class NotificationController {
  constructor(private service: NotificationService) {}

  createNotification = async (req: Request, res: Response) => {
    const notification = await this.service.createNotification(
      req.body.userId,
      req.body.message
    );
    res.json({ success: true, data: notification });
  };

  getUserNotifications = async (req: Request, res: Response) => {
    const notifications = await this.service.getUserNotifications(req.params.userId);
    res.json({ success: true, data: notifications });
  };
}
```

7. **Create routes** (`routes/notification.routes.ts`)
```typescript
import { Router } from 'express';
import { NotificationController } from '../controllers/notification.controller';
import { auth } from '../../../middleware/auth.middleware';

const router = Router();
const controller = new NotificationController(/* inject dependencies */);

router.post('/', auth, controller.createNotification);
router.get('/:userId', auth, controller.getUserNotifications);

export default router;
```

8. **Register routes in app.ts**
```typescript
import notificationRoutes from './features/notifications/routes/notification.routes';
app.use('/v1/notifications', notificationRoutes);
```

### Middleware Usage

**Authentication Middleware**
```typescript
import { auth } from '@/middleware/auth.middleware';

// Protect routes requiring authentication
router.get('/profile', auth, userController.getProfile);
```

**Role-Based Authorization**
```typescript
import { auth, checkUserRole } from '@/middleware/auth.middleware';

// Admin-only routes
router.post('/products', auth, checkUserRole(['admin']), productController.create);
```

**Request Validation**
```typescript
import { validateRequest } from '@/middleware/validation.middleware';
import { createUserSchema } from '../schemas/user.schema';

router.post('/users', validateRequest(createUserSchema), userController.create);
```

### Error Handling

The application uses centralized error handling:

```typescript
// In your service/controller
import { ApiError } from '@/middleware/api-error.middleware';

// Throw errors
throw new ApiError('User not found', 404);
throw new ApiError('Unauthorized', 401);
throw new ApiError('Validation failed', 400);

// Errors are automatically caught and formatted
```

### Database Operations

**Using Prisma Client**
```typescript
import { PrismaService } from '@/config/prisma.config';

const prismaService = PrismaService.getInstance();
const prisma = prismaService.client;

// CRUD operations
const users = await prisma.user.findMany();
const user = await prisma.user.findUnique({ where: { id } });
const newUser = await prisma.user.create({ data: userData });
const updated = await prisma.user.update({ where: { id }, data: updateData });
await prisma.user.delete({ where: { id } });
```

### Best Practices

1. **Keep business logic in services** - Controllers should only handle HTTP concerns
2. **Use dependency injection** - Pass dependencies through constructors
3. **Validate all inputs** - Use Zod schemas for runtime validation
4. **Type everything** - Leverage TypeScript's type system
5. **Write tests** - Cover critical business logic with unit tests
6. **Use transactions** - For operations that modify multiple tables
7. **Log appropriately** - Use structured logging with Pino
8. **Handle errors gracefully** - Use try-catch and proper error responses

### Common Tasks

**Creating a Migration**
```bash
npx prisma migrate dev --name add_user_avatar
```

**Resetting Database**
```bash
npx prisma migrate reset
```

**Viewing Database**
```bash
npx prisma studio
```

**Generating Prisma Client**
```bash
npx prisma generate
```

## 🛠️ Setup from Scratch (Tutorial)

If you want to build a similar project from scratch, here's a condensed guide:

### 1. Initialize Project
```bash
mkdir my-api && cd my-api
npm init -y
```

### 2. Install Core Dependencies
```bash
# Production dependencies
npm install express cors dotenv @prisma/client bcrypt jsonwebtoken zod uni-response pino pino-http helmet express-rate-limit

# Development dependencies
npm install --save-dev typescript tsx nodemon @types/node @types/express @types/cors @types/bcrypt @types/jsonwebtoken tsc-alias prisma
```

### 3. Setup TypeScript
Create `tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### 4. Setup Prisma
```bash
npx prisma init
# Edit prisma/schema.prisma with your models
npx prisma generate
npx prisma migrate dev --name init
```

### 5. Create Basic Structure
```bash
mkdir -p src/{config,features,middleware,utils,types}
mkdir -p src/features/user/{controllers,repositories,routes,schemas,services,types}
```

### 6. Add Scripts to package.json
```json
{
  "scripts": {
    "build": "rm -rf dist && tsc && tsc-alias",
    "start": "node dist/server.js",
    "dev": "nodemon --ext ts --exec tsx src/server.ts",
    "test": "vitest"
  }
}
```

### 7. Create Entry Point
Create `src/server.ts` and `src/app.ts` following the structure in this repository.

### 8. Setup Code Quality Tools
```bash
npm install --save-dev eslint prettier @typescript-eslint/parser husky lint-staged vitest
npx husky install
```

## 🐛 Troubleshooting

### Common Issues

**Database Connection Errors**
```bash
# Check if PostgreSQL is running
sudo service postgresql status  # Linux
brew services list              # macOS
# Check DATABASE_URL format
postgresql://username:password@host:port/database
```

**Prisma Client Issues**
```bash
# Regenerate Prisma Client
npx prisma generate

# Reset if migrations are out of sync
npx prisma migrate reset
```

**Port Already in Use**
```bash
# Find and kill process using port 5000
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/macOS
lsof -ti:5000 | xargs kill -9
```

**JWT Token Errors**
- Ensure `JWT_SECRET` is at least 32 characters
- Check token expiration time
- Verify token is sent in Authorization header: `Bearer <token>`

**Stripe Webhook Issues**
- Install Stripe CLI for local testing
- Use correct webhook secret for environment (test/production)
- Verify webhook endpoint is exposed and accessible

**TypeScript Build Errors**
```bash
# Clean build
rm -rf dist
npm run build

# Check TypeScript config
npx tsc --noEmit
```

**Environment Variables Not Loading**
- Ensure `.env` file is in root directory
- Check file naming (`.env`, not `.env.example`)
- Restart development server after changes
- Verify all required variables are set

**CORS Errors**
- Add frontend URL to `WHITE_LIST_URLS`
- Ensure URLs include protocol (http/https)
- Check CORS middleware configuration in `app.ts`

### Getting Help

1. Check existing GitHub issues
2. Review error logs in console
3. Use Prisma Studio to inspect database: `npx prisma studio`
4. Enable debug logging: Set `LOG_LEVEL=debug` in `.env`
5. Create a new issue with:
   - Error message and stack trace
   - Steps to reproduce
   - Environment details (Node version, OS, etc.)

## 🧪 Testing

This project uses Vitest for unit and integration testing.

### Running Tests

```bash
# Run tests in watch mode
npm test

# Run tests once (CI mode)
npm run test:ci

# Run tests with coverage
npm run test -- --coverage
```

### Test Structure

Tests are located in `__tests__` folders within each feature:

```
src/features/user/__tests__/
  ├── user.service.test.ts
  ├── user.controller.test.ts
  └── user.repository.test.ts
```

### Writing Tests

Example test file:

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { UserService } from '../services/user.service';

describe('UserService', () => {
  let userService: UserService;

  beforeEach(() => {
    userService = new UserService();
  });

  it('should create a user', async () => {
    const user = await userService.createUser({
      email: 'test@example.com',
      password: 'password123'
    });
    expect(user).toBeDefined();
    expect(user.email).toBe('test@example.com');
  });
});
```

## 🚀 Deployment

### Prerequisites for Production

1. PostgreSQL database (hosted)
2. Stripe account in production mode
3. Cloudinary account
4. SMTP email service
5. Environment variables configured

### Build for Production

```bash
# Install dependencies
npm install --production=false

# Build the project
npm run build

# Start production server
npm start
```

### Deployment Platforms

#### **Heroku**

```bash
# Login to Heroku
heroku login

# Create app
heroku create modular-commerce-api

# Add PostgreSQL
heroku addons:create heroku-postgresql:mini

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-secret
# ... set all other env vars

# Deploy
git push heroku main

# Run migrations
heroku run npx prisma migrate deploy
```

#### **Railway**

1. Connect your GitHub repository
2. Add PostgreSQL database addon
3. Set environment variables in Railway dashboard
4. Deploy automatically on push

#### **DigitalOcean App Platform**

1. Create a new app from GitHub
2. Add managed PostgreSQL database
3. Configure environment variables
4. Set build command: `npm run build`
5. Set run command: `npm start`

#### **AWS EC2 / VPS**

```bash
# SSH into server
ssh user@your-server-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone repository
git clone https://github.com/Morizuq/modular-commerce-api.git
cd modular-commerce-api

# Install dependencies
npm install

# Set up environment variables
nano .env

# Build project
npm run build

# Install PM2
sudo npm install -g pm2

# Start with PM2
pm2 start dist/server.js --name modular-commerce-api
pm2 save
pm2 startup
```

### Database Migrations in Production

```bash
# Run migrations
npx prisma migrate deploy

# Generate Prisma Client
npx prisma generate
```

### Health Checks

The API includes a heartbeat endpoint for health monitoring:

```bash
GET /heartbeat
```

Each feature also has its own heartbeat endpoint:
- `/v1/users/`
- `/v1/products/heartbeat`
- `/v1/carts/heartbeat`
- etc.

### Monitoring & Logging

The application uses Pino for structured logging. In production, logs can be:
- Streamed to logging services (Papertrail, Loggly, etc.)
- Stored in files
- Sent to monitoring platforms (DataDog, New Relic, etc.)

Example PM2 log configuration:

```bash
pm2 start dist/server.js --name modular-commerce-api --log modular-commerce-api.log
```

## ❓ FAQ

### General Questions

**Q: What is the difference between this and other e-commerce APIs?**
A: This API follows clean architecture with a feature-based structure, making it highly maintainable and scalable. Each feature is self-contained with its own controllers, services, repositories, and tests.

**Q: Can I use this for my own e-commerce project?**
A: Yes! This is an open-source project under the MIT license. You can use, modify, and distribute it for personal or commercial projects.

**Q: Is this production-ready?**
A: Yes, the API includes security features (Helmet, rate limiting, JWT), error handling, logging, and graceful shutdown mechanisms suitable for production use.

### Technical Questions

**Q: How do I add a new feature?**
A: Follow the feature-based structure:
1. Create a folder under `src/features/`
2. Add controllers, services, repositories, routes, schemas, and types
3. Register routes in `app.ts`
4. See the [Development Guide](#-development-guide) for details

**Q: How do I switch from PostgreSQL to another database?**
A: Update the Prisma datasource in `schema.prisma`:
```prisma
datasource db {
  provider = "mysql" // or "mongodb", "sqlite", etc.
  url      = env("DATABASE_URL")
}
```
Then run migrations: `npx prisma migrate dev`

**Q: Can I use this with GraphQL instead of REST?**
A: Yes! The business logic in services is framework-agnostic. You'd only need to replace the controllers and routes with GraphQL resolvers.

**Q: How do I implement rate limiting per user?**
A: Modify the rate limiter middleware to use user ID as the key instead of IP address. See `src/middleware/security.middleware.ts`.

**Q: Where are uploaded images stored?**
A: Images are uploaded to Cloudinary. You can switch to AWS S3 or other storage by modifying `src/features/upload/services/upload.service.ts`.

**Q: How do I add new payment methods?**
A: The payment service is in `src/features/payment/services/payment.service.ts`. You can add PayPal, Razorpay, or other payment gateways by implementing similar service methods.

**Q: How do I customize email templates?**
A: Email templates can be added in the user service methods that send emails (forgot password, etc.). Consider using a templating engine like Handlebars or EJS.

**Q: Can I deploy this on serverless (AWS Lambda)?**
A: Yes, but you'll need to adjust the server startup. Consider using Serverless Framework or AWS SAM. Note that database connections need to be handled carefully in serverless environments.

### Authentication Questions

**Q: How do I create an admin user?**
A: Use the `/v1/users/create-admin` endpoint with a valid registration payload. Make sure to protect this endpoint in production.

**Q: How long do JWT tokens last?**
A: Check the token generation in `src/utils/generate-token.util.ts`. You can adjust the expiration time there.

**Q: Can I implement refresh tokens?**
A: Yes! Add a refresh token field to the User model, generate both access and refresh tokens on login, and create an endpoint to refresh access tokens.

**Q: How do I implement social login with Facebook/Twitter?**
A: Similar to Google OAuth implementation in `src/features/user/services/user.service.ts`, add providers for Facebook and Twitter using their respective authentication libraries.

### Performance Questions

**Q: How do I optimize database queries?**
A: 
- Use Prisma's `select` to fetch only needed fields
- Add database indexes for frequently queried fields
- Use `include` wisely to avoid N+1 queries
- Consider implementing caching with Redis

**Q: Should I add Redis caching?**
A: For high-traffic applications, yes. Cache frequently accessed data like product listings, user sessions, and cart data.

**Q: How do I handle file uploads for large files?**
A: Consider implementing chunked uploads and use presigned URLs for direct uploads to cloud storage (S3, Cloudinary).

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feat/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feat/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing feature-based structure
- Write tests for new features
- Run `npm run lint` and `npm run format` before committing
- Use conventional commit messages
- Update documentation for API changes

## 📝 License

This project is licensed under the MIT License.

## 👥 Authors

- **Morizuq Shoneye** - [GitHub](https://github.com/Morizuq)

## 🙏 Acknowledgments

- Built with best practices from Node.js, Express, and TypeScript communities
- Inspired by clean architecture principles
- Thanks to all contributors and maintainers

## 📧 Support

For support and questions:
- Create an issue in the repository
- Email: morizuqshoneye@gmail.com

## 🔗 Related Links

- [Frontend Repository](#) (if applicable)
- [API Documentation](#) (if using Swagger/Postman)
- [Project Website](#)

---

Made with ❤️ by Morizuq Shoneye
