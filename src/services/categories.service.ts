import { api } from './axios';
import type { Category } from '@/types/product.types';
import type { ApiResponse } from '@/types/api.types';

export const categoriesService = {
  async getCategories(): Promise<ApiResponse<Category[]>> {
    const response = await api.get<ApiResponse<Category[]>>('/categories');
    return {
      success: response.data.success,
      data: response.data.data?.data || [],
    };
  },

  async getCategoryById(id: string): Promise<ApiResponse<Category>> {
    const response = await api.get<ApiResponse<Category>>(`/categories/${id}`);
    return response.data;
  },

  async getCategoryByName(name: string): Promise<ApiResponse<Category>> {
    const response = await api.get<ApiResponse<Category>>(`/categories/name/${name}`);
    return response.data;
  },
};

export default categoriesService;