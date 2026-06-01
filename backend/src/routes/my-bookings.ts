import express, { Request, Response } from "express";
import Hotel from "../models/hotel";
import verifyToken from "../middleware/auth";

const router = express.Router();

router.get("/", verifyToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).userId;
    const hotels = await Hotel.find({ "bookings.userId": userId }).lean();

    const results = hotels.flatMap((hotel: any) =>
      (hotel.bookings || [])
        .filter((b: any) => b.userId === userId)
        .map((booking: any) => ({
          ...booking,
          hotelName: hotel.name,
          hotelCity: hotel.city,
          hotelCountry: hotel.country,
          hotelImage: hotel.imageUrls?.[0] || "",
          hotelStarRating: hotel.starRating,
        }))
    );

    results.sort((a: any, b: any) => new Date(b.checkIn).getTime() - new Date(a.checkIn).getTime());
    res.status(200).json(results);
  } catch (error) {
    console.error("Fetch bookings error:", error);
    res.status(500).json({ message: "Error fetching bookings" });
  }
});

router.patch("/:bookingId/cancel", verifyToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const { bookingId } = req.params;
    const userId = (req as any).userId;

    const hotel = await Hotel.findOne({ "bookings._id": bookingId });
    if (!hotel) { res.status(404).json({ message: "Booking not found" }); return; }

    const booking = hotel.bookings.find((b: any) => b._id.toString() === bookingId && b.userId === userId);
    if (!booking) { res.status(404).json({ message: "Booking not found" }); return; }

    if (new Date((booking as any).checkIn) <= new Date()) {
      res.status(400).json({ message: "Cannot cancel a booking that has already started" }); return;
    }

    (booking as any).status = "Cancelled";
    await hotel.save();
    res.json({ message: "Booking cancelled successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error cancelling booking" });
  }
});

export default router;
