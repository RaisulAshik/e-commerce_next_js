// Auth service
import api from "./api";
import { API_ENDPOINTS } from "@/lib/constants";
import { LoginRequest, RegisterRequest, AuthResponse, ForgotPasswordRequest, ResetPasswordRequest } from "@/types";
import { setAccessToken, setRefreshToken, clearTokens } from "@/lib/token";

export const authService = {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const { data } = await api.post(API_ENDPOINTS.LOGIN, credentials);
    setAccessToken(data.accessToken, data.expiresIn);
    setRefreshToken(data.refreshToken);
    return data;
  },

  async register(userData: RegisterRequest): Promise<AuthResponse> {
    const { data } = await api.post(API_ENDPOINTS.REGISTER, userData);
    setAccessToken(data.accessToken, data.expiresIn);
    setRefreshToken(data.refreshToken);
    return data;
  },

  async logout(): Promise<void> {
    try {
      await api.post(API_ENDPOINTS.LOGOUT);
    } finally {
      clearTokens();
    }
  },

  async forgotPassword(data: ForgotPasswordRequest): Promise<{ message: string }> {
    const response = await api.post(API_ENDPOINTS.FORGOT_PASSWORD, data);
    return response.data;
  },

  async resetPassword(data: ResetPasswordRequest): Promise<{ message: string }> {
    const response = await api.post(API_ENDPOINTS.RESET_PASSWORD, data);
    return response.data;
  },
};

export default authService;