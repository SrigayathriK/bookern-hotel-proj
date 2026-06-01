import axios from "axios";
import { BookingType } from "../shared/type";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || "";

export const createBooking = async (
  hotelId: string,
  bookingData: {
    firstName: string;
    lastName: string;
    email: string;
    adultCount: number;
    childCount: number;
    checkIn: string;
    checkOut: string;
    totalCost: number;
  }
) => {
  const response = await axios.post(
    `${API_BASE_URL}/api/hotels/${hotelId}/bookings`,
    bookingData,
    { withCredentials: true }
  );
  return response.data;
};

export const fetchMyBookings = async (): Promise<BookingType[]> => {
  const response = await axios.get<BookingType[]>(`${API_BASE_URL}/api/my-bookings`, {
    withCredentials: true,
  });
  return response.data;
};

export const cancelBooking = async (bookingId: string) => {
  const response = await axios.patch(
    `${API_BASE_URL}/api/my-bookings/${bookingId}/cancel`,
    {},
    { withCredentials: true }
  );
  return response.data;
};
