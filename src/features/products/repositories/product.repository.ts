import { PrismaClient, Product } from '@prisma/client';

import { UploadService } from '../../../features/upload/services/upload.service';

import { CreateProductInput, ProductQueryFilters } from '../types/product.types';

export class ProductRepository {
  private prisma: PrismaClient;
  private uploadService: UploadService;

  constructor(prismaClient: PrismaClient) {
    this.prisma = prismaClient;
    this.uploadService = new UploadService();
  }

  async createProduct(data: CreateProductInput) {
    const originalPrices = data.specs.map(s => s.originalPrice);
    const discountPrices = data.specs.map(s => s.discountPrice ?? s.originalPrice);

    return this.prisma.product.create({
      data: {
        name: data.name,
        description: data.description,
        category: data.category,
        subcategory: data.subcategory,
        collection: data.collection,
        stock: data.stock,
        images: data.images,
        originalPriceMin: Math.min(...originalPrices),
        originalPriceMax: Math.max(...originalPrices),
        discountPriceMin: Math.min(...discountPrices),
        discountPriceMax: Math.max(...discountPrices),
        specs: {
          create: data.specs.map(spec => ({
            size: spec.size,
            originalPrice: spec.originalPrice,
            discountPrice: spec.discountPrice ?? spec.originalPrice,
            colors: {
              create: spec.colors.map(color => ({
                color: color.color,
                quantity: color.quantity,
              })),
            },
          })),
        },
      },
      include: {
        specs: {
          include: {
            colors: true,
          },
        },
      },
    });
  }

  async updateProduct(productId: string, data: Partial<CreateProductInput>) {
    // 1️⃣ Prepare specs handling
    const specsToCreate = data.specs?.map(spec => ({
      size: spec.size,
      originalPrice: spec.originalPrice,
      discountPrice: spec.discountPrice ?? spec.originalPrice,
      colors: {
        create: spec.colors.map(color => ({
          color: color.color,
          quantity: color.quantity,
        })),
      },
    }));

    // 2️⃣ Compute price ranges if specs provided
    const originalPrices = data.specs?.map(s => s.originalPrice) ?? [];
    const discountPrices = data.specs?.map(s => s.discountPrice ?? s.originalPrice) ?? [];

    const priceUpdates =
      data.specs && data.specs.length > 0
        ? {
          originalPriceMin: Math.min(...originalPrices),
          originalPriceMax: Math.max(...originalPrices),
          discountPriceMin: Math.min(...discountPrices),
          discountPriceMax: Math.max(...discountPrices),
        }
        : {};

    // 3️⃣ Transaction to safely update product and specs
    return this.prisma.$transaction(async tx => {
      // a) Delete old specs and colors if new specs are provided
      if (specsToCreate) {
        // Delete colors first
        await tx.productColor.deleteMany({
          where: {
            spec: {
              productId,
            },
          },
        });

        // Delete specs
        await tx.productSpec.deleteMany({
          where: { productId },
        });
      }

      // b) Update product with price aggregates and other fields
      const updatedProduct = await tx.product.update({
        where: { id: productId },
        data: {
          ...data,
          ...priceUpdates,
          specs: specsToCreate ? { create: specsToCreate } : undefined,
        },
        include: {
          specs: {
            include: {
              colors: true,
            },
          },
        },
      });

      return updatedProduct;
    });
  }

  async deleteProduct(productId: string) {
    return this.prisma.product.delete({
      where: { id: productId },
    });
  }

  // OPEN to ALL
  async getProductById(productId: string) {
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
      include: {
        specs: {
          include: {
            colors: true,
          },
        },
        reviews: {
          select: {
            rating: true,
            comment: true,
            user: {
              select: {
                id: true,
                firstName: true,
                email: true,
              },
            },
          },
        },
      },
    });

    // const resolvedImages = product?.images.map((key) => this.uploadService.getSignedUrl(key)) || [];

    return {
      ...product,
      // images: await Promise.all(resolvedImages),
    };
  }

  async getProducts(filters: ProductQueryFilters) {
    const {
      search,
      category,
      minPrice,
      maxPrice,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 12,
    } = filters;

    const products = await this.prisma.product.findMany({
      where: {
        AND: [
          search
            ? {
              OR: [
                { name: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
              ],
            }
            : {},
          category ? { category } : {},
          minPrice !== undefined ? { originalPriceMin: { gte: minPrice } } : {},
          maxPrice !== undefined ? { originalPriceMax: { lte: maxPrice } } : {},
        ],
      },
      orderBy: {
        [sortBy]: sortOrder,
      },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true,
        name: true,
        description: true,
        category: true,
        images: true,
        stock: true,
        originalPriceMin: true,
        originalPriceMax: true,
        discountPriceMin: true,
        discountPriceMax: true,
        createdAt: true,
      },
    });

    const results = await Promise.all(
      products.map(async product => {
        const resolvedImages = await Promise.all(
          product.images.map(key => this.uploadService.getSignedUrl(key)),
        );

        return {
          ...product,
          images: await Promise.all(resolvedImages),
        };
      }),
    );
    return results;
  }
}
