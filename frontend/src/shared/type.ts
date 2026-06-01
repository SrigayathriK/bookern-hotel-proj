export type UserType = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  city: string;
  country: string;
  role: "user" | "admin";
};

export type ReviewType = {
  _id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type HotelType = {
  _id: string;
  userId: string;
  name: string;
  city: string;
  country: string;
  description: string;
  type: string;
  adultCount: number;
  childCount: number;
  facilities: string[];
  pricePerNight: number;
  starRating: number;
  imageUrls: string[];
  lastUpdated: string;
  bookings: BookingType[];
  reviews: ReviewType[];
};

export type BookingType = {
  _id: string;
  hotelId?: string;
  hotelName?: string;
  hotelCity?: string;
  hotelCountry?: string;
  hotelImage?: string;
  hotelStarRating?: number;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  adultCount: number;
  childCount: number;
  checkIn: Date | string;
  checkOut: Date | string;
  totalCost: number;
  status: string;
  createdAt?: string;
};

export type BookingFormData = {
  firstName: string;
  lastName: string;
  email: string;
  adultCount: number;
  childCount: number;
  checkIn: string;
  checkOut: string;
};

export type HotelSearchResponse = {
  data: HotelType[];
  pagination: {
    total: number;
    page: number;
    pages: number;
  };
};

export type SearchQuery = {
  destination: string;
  checkIn: string;
  checkOut: string;
  adultCount: string;
  childCount: string;
  page: string;
  stars: string[];
  types: string[];
  facilities: string[];
  maxPrice: string;
  sortOption: string;
};
