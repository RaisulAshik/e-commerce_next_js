// Search service
import api from "./api";
import { API_ENDPOINTS } from "@/lib/constants";
import { ProductFilters, ProductsResponse } from "@/types";
import { buildQueryString } from "@/lib/utils";

export const searchService = {
  async searchProducts(query: string, filters?: ProductFilters): Promise<ProductsResponse> {
    const params = { search: query, ...filters };
    const queryString = buildQueryString(params);
    const { data } = await api.get(`${API_ENDPOINTS.SEARCH}?${queryString}`);
    return data;
  },
};

export default searchService;