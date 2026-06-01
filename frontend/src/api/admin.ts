import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL || "";

export const fetchAdminStats = async () => {
  const response = await axios.get(`${API_BASE_URL}/api/admin/stats`, {
    withCredentials: true,
  });
  return response.data;
};

export const fetchAdminUsers = async () => {
  const response = await axios.get(`${API_BASE_URL}/api/admin/users`, {
    withCredentials: true,
  });
  return response.data;
};

export const fetchAdminHotels = async () => {
  const response = await axios.get(`${API_BASE_URL}/api/admin/hotels`, {
    withCredentials: true,
  });
  return response.data;
};

export const fetchAdminBookings = async () => {
  const response = await axios.get(`${API_BASE_URL}/api/admin/bookings`, {
    withCredentials: true,
  });
  return response.data;
};

export const deleteAdminHotel = async (hotelId: string) => {
  await axios.delete(`${API_BASE_URL}/api/admin/hotels/${hotelId}`, {
    withCredentials: true,
  });
};

export const deleteAdminUser = async (userId: string) => {
  await axios.delete(`${API_BASE_URL}/api/admin/users/${userId}`, {
    withCredentials: true,
  });
};

export const updateUserRole = async (userId: string, role: string) => {
  const response = await axios.patch(
    `${API_BASE_URL}/api/admin/users/${userId}/role`,
    { role },
    { withCredentials: true }
  );
  return response.data;
};
