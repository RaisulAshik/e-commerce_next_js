// Order service
import api from "./api";
import { API_ENDPOINTS } from "@/lib/constants";
import { Order, OrdersResponse } from "@/types";
import { buildQueryString } from "@/lib/utils";

export interface CreateOrderInput {
  items: { productId: string; quantity: number; variant?: string }[];
  shippingAddressId: string;
  billingAddressId?: string;
  paymentMethod: string;
  notes?: string;
}

export const orderService = {
  async getOrders(page?: number, limit?: number): Promise<OrdersResponse> {
    const query = buildQueryString({ page, limit });
    const url = query ? `${API_ENDPOINTS.ORDERS}?${query}` : API_ENDPOINTS.ORDERS;
    const { data } = await api.get(url);
    return data;
  },

  async getOrder(id: string): Promise<Order> {
    const { data } = await api.get(API_ENDPOINTS.ORDER(id));
    return data;
  },

  async createOrder(orderData: CreateOrderInput): Promise<Order> {
    const { data } = await api.post(API_ENDPOINTS.ORDERS, orderData);
    return data;
  },

  async cancelOrder(id: string): Promise<Order> {
    const { data } = await api.post(API_ENDPOINTS.CANCEL_ORDER(id));
    return data;
  },
};

export default orderService;