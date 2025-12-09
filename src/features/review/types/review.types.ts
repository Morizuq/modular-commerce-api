export interface ReviewInputType {
  rating: 1 | 2 | 3 | 4 | 5;
  comment?: string;
  productId: string;
  userId: string;
}

export interface ReviewUpdateType {
  rating?: 1 | 2 | 3 | 4 | 5;
  comment?: string;
}
