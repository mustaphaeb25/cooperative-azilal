import { api } from './axios';
import type { Order, CreateOrderData, OrdersQueryParams } from '@/types/order.types';
import type { ApiResponse, PaginatedResponse } from '@/types/api.types';

export const ordersService = {
  async createOrder(data: CreateOrderData): Promise<ApiResponse<any>> {
    const response = await api.post<ApiResponse<any>>('/orders', data);
    return response.data;
  },

  async getOrders(params?: OrdersQueryParams): Promise<ApiResponse<any>> {
    const response = await api.get<ApiResponse<any>>('/orders', { params });
    return {
      success: response.data.success,
      data: {
        data: response.data.data || [],
        meta: response.data.pagination,
      },
    };
  },

  async getOrderById(id: string): Promise<ApiResponse<any>> {
    const response = await api.get<ApiResponse<any>>(`/orders/${id}`);
    return response.data;
  },

  async cancelOrder(id: string): Promise<ApiResponse<Order>> {
    const response = await api.delete<ApiResponse<Order>>(`/orders/${id}/cancel`);
    return response.data;
  },

  async getPaymentMethods(): Promise<ApiResponse<{ methods: string[] }>> {
    const response = await api.get<ApiResponse<{ methods: string[] }>>('/orders/payment-methods');
    return response.data;
  },
};

export default ordersService;