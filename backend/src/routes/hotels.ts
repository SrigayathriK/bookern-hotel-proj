import express, { Request, Response } from "express";
import mongoose from "mongoose";
import Hotel from "../models/hotel";
import verifyToken from "../middleware/auth";

const router = express.Router();

// GET all hotels
router.get("/", async (req: Request, res: Response): Promise<void> => {
  try {
    const hotels = await Hotel.find().lean();
    res.json(hotels);
  } catch (error) {
    res.status(500).json({ message: "Error fetching hotels" });
  }
});

// GET search hotels
router.get("/search", async (req: Request, res: Response): Promise<void> => {
  try {
    const { destination, page, stars, types, facilities, maxPrice, sortOption } = req.query;
    const query: any = {};

    if (destination && (destination as string).trim()) {
      query.$or = [
        { city: { $regex: destination as string, $options: "i" } },
        { country: { $regex: destination as string, $options: "i" } },
        { name: { $regex: destination as string, $options: "i" } },
      ];
    }

    if (stars && (stars as string).trim()) {
      const starArray = (stars as string).split(",").map(Number).filter((s) => !isNaN(s));
      if (starArray.length > 0) query.starRating = { $in: starArray };
    }

    if (types && (types as string).trim()) {
      const typeArray = (types as string).split(",").filter((t) => t.trim());
      if (typeArray.length > 0) query.type = { $in: typeArray };
    }

    if (facilities && (facilities as string).trim()) {
      const facilityArray = (facilities as string).split(",").filter((f) => f.trim());
      if (facilityArray.length > 0) query.facilities = { $all: facilityArray };
    }

    if (maxPrice && !isNaN(Number(maxPrice))) {
      query.pricePerNight = { $lte: Number(maxPrice) };
    }

    const sort: any = {};
    switch (sortOption as string) {
      case "priceAsc": sort.pricePerNight = 1; break;
      case "priceDesc": sort.pricePerNight = -1; break;
      case "starAsc": sort.starRating = 1; break;
      case "starDesc": sort.starRating = -1; break;
      default: sort.lastUpdated = -1;
    }

    const pageNum = Math.max(1, parseInt((page as string) || "1", 10));
    const limit = 10;
    const skip = (pageNum - 1) * limit;

    const [hotels, total] = await Promise.all([
      Hotel.find(query).sort(sort).skip(skip).limit(limit).lean(),
      Hotel.countDocuments(query),
    ]);

    res.json({ data: hotels, pagination: { page: pageNum, pages: Math.ceil(total / limit), total } });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Error searching hotels" });
  }
});

// GET hotel by ID
router.get("/:hotelId", async (req: Request, res: Response): Promise<void> => {
  try {
    const { hotelId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(hotelId)) {
      res.status(400).json({ message: "Invalid hotel ID" }); return;
    }
    const hotel = await Hotel.findById(hotelId).lean();
    if (!hotel) { res.status(404).json({ message: "Hotel not found" }); return; }
    res.json(hotel);
  } catch (error) {
    res.status(500).json({ message: "Error fetching hotel" });
  }
});

// POST book a hotel
router.post("/:hotelId/bookings", verifyToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const { hotelId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(hotelId)) {
      res.status(400).json({ message: "Invalid hotel ID" }); return;
    }
    const hotel = await Hotel.findById(hotelId);
    if (!hotel) { res.status(404).json({ message: "Hotel not found" }); return; }

    const { firstName, lastName, email, adultCount, childCount, checkIn, checkOut } = req.body;
    if (!firstName || !lastName || !email || !checkIn || !checkOut) {
      res.status(400).json({ message: "Missing required booking details" }); return;
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
      res.status(400).json({ message: "Invalid dates" }); return;
    }
    if (checkInDate >= checkOutDate) {
      res.status(400).json({ message: "Check-out must be after check-in" }); return;
    }

    const hasConflict = hotel.bookings.some((b: any) => {
      if (b.status === "Cancelled") return false;
      const bIn = new Date(b.checkIn);
      const bOut = new Date(b.checkOut);
      return (checkInDate < bOut && checkOutDate > bIn);
    });

    if (hasConflict) {
      res.status(409).json({ message: "Hotel is not available for selected dates" }); return;
    }

    const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 3600 * 24));
    const totalCost = hotel.pricePerNight * nights;

    const booking: any = {
      hotelId: hotel._id,
      userId: (req as any).userId,
      firstName,
      lastName,
      email,
      adultCount: Number(adultCount) || 1,
      childCount: Number(childCount) || 0,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      totalCost,
      status: "Confirmed",
    };

    hotel.bookings.push(booking);
    await hotel.save();

    // Send email (non-blocking)
    try {
      const { sendBookingConfirmation } = await import("../utils/email");
      sendBookingConfirmation(email, {
        firstName,
        hotelName: hotel.name,
        checkIn: checkInDate.toDateString(),
        checkOut: checkOutDate.toDateString(),
        totalCost,
        adults: Number(adultCount) || 1,
        children: Number(childCount) || 0,
      }).catch(() => {});
    } catch (_) {}

    const newBooking = hotel.bookings[hotel.bookings.length - 1];
    res.status(201).json({ message: "Booking confirmed", booking: newBooking });
  } catch (error) {
    console.error("Booking error:", error);
    res.status(500).json({ message: "Error creating booking" });
  }
});

// POST add review
router.post("/:hotelId/reviews", verifyToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const { hotelId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(hotelId)) {
      res.status(400).json({ message: "Invalid hotel ID" }); return;
    }
    const hotel = await Hotel.findById(hotelId);
    if (!hotel) { res.status(404).json({ message: "Hotel not found" }); return; }

    const { rating, comment, userName } = req.body;
    if (!rating || !comment) {
      res.status(400).json({ message: "Rating and comment are required" }); return;
    }

    const userId = (req as any).userId;
    const alreadyReviewed = hotel.reviews?.some((r: any) => r.userId === userId);
    if (alreadyReviewed) {
      res.status(400).json({ message: "You have already reviewed this hotel" }); return;
    }

    (hotel.reviews as any[]).push({ userId, userName: userName || "Guest", rating: Number(rating), comment });
    await hotel.save();
    res.status(201).json({ message: "Review added", reviews: hotel.reviews });
  } catch (error) {
    res.status(500).json({ message: "Error adding review" });
  }
});

// GET availability
router.get("/:hotelId/availability", async (req: Request, res: Response): Promise<void> => {
  try {
    const hotel = await Hotel.findById(req.params.hotelId).select("bookings").lean();
    if (!hotel) { res.status(404).json({ message: "Hotel not found" }); return; }
    const bookedDates = (hotel.bookings || [])
      .filter((b: any) => b.status !== "Cancelled")
      .map((b: any) => ({ from: b.checkIn, to: b.checkOut }));
    res.json({ bookedDates });
  } catch (error) {
    res.status(500).json({ message: "Error fetching availability" });
  }
});

export default router;
