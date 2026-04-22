import { api } from './axios';
import type { Cart, AddToCartData, UpdateCartItemData } from '@/types/cart.types';
import type { ApiResponse } from '@/types/api.types';

export const cartService = {
  async getCart(): Promise<ApiResponse<Cart>> {
    const response = await api.get<ApiResponse<Cart>>('/cart');
    return response.data;
  },

  async addItem(data: AddToCartData): Promise<ApiResponse<Cart>> {
    const response = await api.post<ApiResponse<Cart>>('/cart/items', data);
    return response.data;
  },

  async updateItem(productId: string, data: UpdateCartItemData): Promise<ApiResponse<Cart>> {
    const response = await api.put<ApiResponse<Cart>>(`/cart/items/${productId}`, data);
    return response.data;
  },

  async removeItem(productId: string): Promise<ApiResponse<Cart>> {
    const response = await api.delete<ApiResponse<Cart>>(`/cart/items/${productId}`);
    return response.data;
  },

  async clearCart(): Promise<ApiResponse<{ message: string }>> {
    const response = await api.delete<ApiResponse<{ message: string }>>('/cart');
    return response.data;
  },
};

export default cartService;