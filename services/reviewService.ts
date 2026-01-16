// Review service
import api from "./api";
import { API_ENDPOINTS } from "@/lib/constants";
import { Review, ReviewsResponse, CreateReviewInput } from "@/types";

export const reviewService = {
  async getReviews(productId: string): Promise<ReviewsResponse> {
    const { data } = await api.get(API_ENDPOINTS.PRODUCT_REVIEWS(productId));
    return data;
  },

  async createReview(reviewData: CreateReviewInput): Promise<Review> {
    const { data } = await api.post(
      API_ENDPOINTS.PRODUCT_REVIEWS(reviewData.productId),
      reviewData
    );
    return data;
  },
};

export default reviewService;