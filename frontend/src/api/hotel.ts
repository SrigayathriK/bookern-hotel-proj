import axios from "axios";
import qs from "qs";
import { HotelType, HotelSearchResponse } from "../shared/type";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || "";

export const fetchAllHotels = async (): Promise<HotelType[]> => {
  const response = await axios.get<HotelType[]>(`${API_BASE_URL}/api/hotels`);
  return response.data;
};

export const fetchHotelById = async (hotelId: string): Promise<HotelType> => {
  const response = await axios.get<HotelType>(`${API_BASE_URL}/api/hotels/${hotelId}`);
  return response.data;
};

export const searchHotels = async (params: {
  destination?: string;
  page?: number;
  stars?: number[];
  types?: string[];
  facilities?: string[];
  maxPrice?: number;
  sortOption?: string;
}): Promise<HotelSearchResponse> => {
  const response = await axios.get<HotelSearchResponse>(`${API_BASE_URL}/api/hotels/search`, {
    params,
    paramsSerializer: (p) => qs.stringify(p, { arrayFormat: "comma", skipNulls: true }),
  });
  return response.data;
};

export const fetchMyHotels = async (): Promise<HotelType[]> => {
  const response = await axios.get<HotelType[]>(`${API_BASE_URL}/api/my-hotels`, {
    withCredentials: true,
  });
  return response.data;
};

export const fetchMyHotelById = async (hotelId: string): Promise<HotelType> => {
  const response = await axios.get<HotelType>(`${API_BASE_URL}/api/my-hotels/${hotelId}`, {
    withCredentials: true,
  });
  return response.data;
};

export const createHotel = async (formData: FormData): Promise<HotelType> => {
  const response = await axios.post<HotelType>(`${API_BASE_URL}/api/my-hotels`, formData, {
    withCredentials: true,
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const updateHotel = async (hotelId: string, formData: FormData): Promise<HotelType> => {
  const response = await axios.put<HotelType>(`${API_BASE_URL}/api/my-hotels/${hotelId}`, formData, {
    withCredentials: true,
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const deleteHotel = async (hotelId: string): Promise<void> => {
  await axios.delete(`${API_BASE_URL}/api/my-hotels/${hotelId}`, {
    withCredentials: true,
  });
};

export const addReview = async (
  hotelId: string,
  reviewData: { rating: number; comment: string; userName: string }
) => {
  const response = await axios.post(`${API_BASE_URL}/api/hotels/${hotelId}/reviews`, reviewData, {
    withCredentials: true,
  });
  return response.data;
};

export const fetchHotelAvailability = async (hotelId: string) => {
  const response = await axios.get(`${API_BASE_URL}/api/hotels/${hotelId}/availability`);
  return response.data;
};
