import { api } from './axios';
import type {
  Product,
  ProductsQueryParams,
  CreateProductData,
  UpdateProductData,
  Category,
} from '@/types/product.types';
import type { ApiResponse, PaginatedResponse } from '@/types/api.types';

export const productsService = {
  async getProducts(params?: ProductsQueryParams): Promise<ApiResponse<PaginatedResponse<Product>>> {
    const queryParams: Record<string, any> = { ...params };
    if (queryParams.categoryNames && queryParams.categoryNames.length > 0) {
      queryParams.categoryNames = queryParams.categoryNames.join(',');
    } else {
      delete queryParams.categoryNames;
    }
    const response = await api.get<ApiResponse<PaginatedResponse<Product>>>('/products', { params: queryParams });
    const { data, pagination } = response.data;
    return {
      success: response.data.success,
      data: {
        data,
        meta: pagination,
      },
    };
  },

  async getProductById(id: string): Promise<ApiResponse<Product>> {
    const response = await api.get<ApiResponse<Product>>(`/products/${id}`);
    return response.data;
  },

  async getProductsByCategory(categoryId: string, params?: Partial<ProductsQueryParams>): Promise<ApiResponse<PaginatedResponse<Product>>> {
    const response = await api.get<ApiResponse<PaginatedResponse<Product>>>(`/products/category/${categoryId}`, { params });
    const { data, pagination } = response.data;
    return {
      success: response.data.success,
      data: {
        data,
        meta: pagination,
      },
    };
  },

  async searchProducts(query: string, params?: Partial<ProductsQueryParams>): Promise<ApiResponse<PaginatedResponse<Product>>> {
    const response = await api.get<ApiResponse<PaginatedResponse<Product>>>('/products/search', { 
      params: { ...params, search: query } 
    });
    const { data, pagination } = response.data;
    return {
      success: response.data.success,
      data: {
        data,
        meta: pagination,
      },
    };
  },

  async createProduct(data: CreateProductData): Promise<ApiResponse<Product>> {
    const response = await api.post<ApiResponse<Product>>('/products', data);
    return response.data;
  },

  async updateProduct(id: string, data: UpdateProductData): Promise<ApiResponse<Product>> {
    const response = await api.put<ApiResponse<Product>>(`/products/${id}`, data);
    return response.data;
  },

  async deleteProduct(id: string): Promise<ApiResponse<{ message: string }>> {
    const response = await api.delete<ApiResponse<{ message: string }>>(`/products/${id}`);
    return response.data;
  },

  async getCategories(): Promise<ApiResponse<Category[]>> {
    const response = await api.get<ApiResponse<Category[]>>('/categories');
    return response.data;
  },

  async getCategoryById(id: string): Promise<ApiResponse<Category>> {
    const response = await api.get<ApiResponse<Category>>(`/categories/${id}`);
    return response.data;
  },
};

export default productsService;