// Category service
import api from "./api";
import { API_ENDPOINTS } from "@/lib/constants";
import { Category, ProductFilters, ProductsResponse } from "@/types";
import { buildQueryString } from "@/lib/utils";

export const categoryService = {
  async getCategories(): Promise<Category[]> {
    const { data } = await api.get(API_ENDPOINTS.CATEGORIES);
    return data;
  },

  async getCategory(slug: string): Promise<Category> {
    const { data } = await api.get(API_ENDPOINTS.CATEGORY(slug));
    return data;
  },

  async getCategoryProducts(
    slug: string,
    filters?: ProductFilters
  ): Promise<ProductsResponse> {
    const query = filters ? buildQueryString(filters as ProductFilters) : "";
    const url = query
      ? `${API_ENDPOINTS.CATEGORY_PRODUCTS(slug)}?${query}`
      : API_ENDPOINTS.CATEGORY_PRODUCTS(slug);
    const { data } = await api.get(url);
    return data;
  },
};

export default categoryService;
