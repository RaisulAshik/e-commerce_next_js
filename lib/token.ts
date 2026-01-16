// Token management utilities
import { getStorageItem, setStorageItem, removeStorageItem } from "./storage";
import { STORAGE_KEYS } from "./constants";

interface TokenData {
  token: string;
  expiresAt: number;
}

// Get access token
export function getAccessToken(): string | null {
  const tokenData = getStorageItem<TokenData | null>(STORAGE_KEYS.AUTH_TOKEN, null);
  if (!tokenData) return null;
  
  if (Date.now() >= tokenData.expiresAt) {
    removeAccessToken();
    return null;
  }
  
  return tokenData.token;
}

// Set access token
export function setAccessToken(token: string, expiresIn: number): void {
  const tokenData: TokenData = {
    token,
    expiresAt: Date.now() + expiresIn * 1000,
  };
  setStorageItem(STORAGE_KEYS.AUTH_TOKEN, tokenData);
}

// Remove access token
export function removeAccessToken(): void {
  removeStorageItem(STORAGE_KEYS.AUTH_TOKEN);
}

// Get refresh token
export function getRefreshToken(): string | null {
  return getStorageItem<string | null>(STORAGE_KEYS.REFRESH_TOKEN, null);
}

// Set refresh token
export function setRefreshToken(token: string): void {
  setStorageItem(STORAGE_KEYS.REFRESH_TOKEN, token);
}

// Remove refresh token
export function removeRefreshToken(): void {
  removeStorageItem(STORAGE_KEYS.REFRESH_TOKEN);
}

// Clear all tokens
export function clearTokens(): void {
  removeAccessToken();
  removeRefreshToken();
}

// Check if user is authenticated
export function isAuthenticated(): boolean {
  return !!getAccessToken();
}

// Decode JWT token
export function decodeToken(token: string): Record<string, unknown> | null {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replaceAll("-", "+").replaceAll("_", "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

// Check if token is expired
export function isTokenExpired(token: string): boolean {
  const decoded = decodeToken(token);
  if (!decoded || !decoded.exp) return true;
  return Date.now() >= (decoded.exp as number) * 1000;
}