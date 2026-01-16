// Product service
import api from "./api";
import { API_ENDPOINTS } from "@/lib/constants";
import { Product, ProductFilters, ProductsResponse } from "@/types";
import { buildQueryString } from "@/lib/utils";

export const productService = {
  async getProducts(filters?: ProductFilters): Promise<ProductsResponse> {
    const query = filters ? buildQueryString(filters as ProductFilters) : "";
    const url = query
      ? `${API_ENDPOINTS.PRODUCTS}?${query}`
      : API_ENDPOINTS.PRODUCTS;
    const { data } = await api.get(url);
    return data;
  },

  async getProduct(id: string): Promise<Product> {
    const { data } = await api.get(API_ENDPOINTS.PRODUCT(id));
    return data;
  },

  async getProductBySlug(slug: string): Promise<Product> {
    const { data } = await api.get(API_ENDPOINTS.PRODUCT_BY_SLUG(slug));
    return data;
  },

  async getFeaturedProducts(limit?: number): Promise<Product[]> {
    const url = limit
      ? `${API_ENDPOINTS.FEATURED_PRODUCTS}?limit=${limit}`
      : API_ENDPOINTS.FEATURED_PRODUCTS;
    const { data } = await api.get(url);
    return data;
  },

  async getRelatedProducts(
    productId: string,
    limit?: number
  ): Promise<Product[]> {
    const url = limit
      ? `${API_ENDPOINTS.RELATED_PRODUCTS(productId)}?limit=${limit}`
      : API_ENDPOINTS.RELATED_PRODUCTS(productId);
    const { data } = await api.get(url);
    return data;
  },
};

export default productService;
