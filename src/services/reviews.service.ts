import { api } from './axios';
import type { Review } from '@/types/product.types';
import type { ApiResponse } from '@/types/api.types';

export interface CreateReviewData {
  productId: string;
  rating: number;
  comment?: string;
}

export const reviewsService = {
  async createReview(data: CreateReviewData): Promise<ApiResponse<Review>> {
    const response = await api.post<ApiResponse<Review>>('/reviews', data);
    return response.data;
  },

  async getProductReviews(productId: string, params?: { page?: number; limit?: number }): Promise<ApiResponse<any>> {
    const response = await api.get<ApiResponse<any>>(`/reviews/product/${productId}`, { params });
    return response.data;
  },
};

export default reviewsService;