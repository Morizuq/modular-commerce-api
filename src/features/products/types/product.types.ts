export interface CreateProductInput {
  name: string;
  description: string;
  category: string;
  subcategory?: string;
  collection?: string;
  stock: number;
  images: string[]; // array of image URLs
  specs: {
    size: string;
    originalPrice: number;
    discountPrice?: number;
    colors: {
      color: string;
      quantity: number;
    }[];
  }[];
}

export interface ProductQueryFilters {
  search?: string;
  category?: string;
  minPrice?: number; // filter by discountPriceMin
  maxPrice?: number; // filter by originalPriceMax
  limit?: number;
  page?: number;
  sortBy?: 'originalPriceMin' | 'createdAt' | 'name' | 'rating';
  sortOrder?: 'asc' | 'desc';
}

export interface ProductResponse {
  id: string;
  name: string;
  description: string;
  category: string;
  subcategory?: string;
  collection?: string;
  stock: number;
  images: string[];
  rating?: number;
  reviewsCount?: number;
  originalPriceMin?: number;
  originalPriceMax?: number;
  discountPriceMin?: number;
  discountPriceMax?: number;
  specs: {
    id: string;
    size: string;
    originalPrice: number;
    discountPrice: number;
    colors: {
      id: string;
      color: string;
      quantity: number;
    }[];
  }[];
  createdAt: Date;
  updatedAt: Date;
}
