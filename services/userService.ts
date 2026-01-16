// User service
import api from "./api";
import { API_ENDPOINTS } from "@/lib/constants";
import { User, Address, UserProfile, AddressInput } from "@/types";

export interface UpdateProfileInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

export const userService = {
  async getProfile(): Promise<UserProfile> {
    const { data } = await api.get(API_ENDPOINTS.USER_PROFILE);
    return data;
  },

  async updateProfile(profileData: UpdateProfileInput): Promise<User> {
    const { data } = await api.put(API_ENDPOINTS.USER_PROFILE, profileData);
    return data;
  },

  async getAddresses(): Promise<Address[]> {
    const { data } = await api.get(API_ENDPOINTS.USER_ADDRESSES);
    return data;
  },

  async createAddress(addressData: AddressInput): Promise<Address> {
    const { data } = await api.post(API_ENDPOINTS.USER_ADDRESSES, addressData);
    return data;
  },

  async updateAddress(id: string, addressData: AddressInput): Promise<Address> {
    const { data } = await api.put(API_ENDPOINTS.USER_ADDRESS(id), addressData);
    return data;
  },

  async deleteAddress(id: string): Promise<void> {
    await api.delete(API_ENDPOINTS.USER_ADDRESS(id));
  },
};

export default userService;