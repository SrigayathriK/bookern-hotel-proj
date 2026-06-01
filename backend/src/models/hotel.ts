import mongoose, { Schema, Document } from "mongoose";
import { HotelType, BookingType, ReviewType } from "../shared/types";

const reviewSchema = new Schema(
  {
    userId: { type: String, required: true },
    userName: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const bookingSchema = new Schema(
  {
    hotelId: { type: Schema.Types.ObjectId },
    userId: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    adultCount: { type: Number, required: true },
    childCount: { type: Number, required: true },
    checkIn: { type: Date, required: true },
    checkOut: { type: Date, required: true },
    totalCost: { type: Number, required: true },
    status: { type: String, default: "Confirmed" },
  },
  { timestamps: true }
);

const availabilityBlockSchema = new Schema({
  from: { type: Date, required: true },
  to: { type: Date, required: true },
});

const hotelSchema = new Schema<HotelType & Document>(
  {
    userId: { type: String, required: true },
    name: { type: String, required: true },
    city: { type: String, required: true },
    country: { type: String, required: true },
    description: { type: String, required: true },
    type: { type: String, required: true },
    adultCount: { type: Number, required: true },
    childCount: { type: Number, required: true },
    facilities: [{ type: String }],
    pricePerNight: { type: Number, required: true },
    starRating: { type: Number, required: true, min: 1, max: 5 },
    imageUrls: [{ type: String }],
    lastUpdated: { type: Date, default: Date.now },
    bookings: [bookingSchema],
    reviews: [reviewSchema],
    availabilityBlocked: [availabilityBlockSchema],
  },
  { timestamps: true }
);

const Hotel = mongoose.model<HotelType & Document>("Hotel", hotelSchema);
export default Hotel;
