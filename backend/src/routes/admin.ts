import express, { Request, Response } from "express";
import Hotel from "../models/hotel";
import User from "../models/user";
import verifyToken from "../middleware/auth";
import verifyAdmin from "../middleware/admin";

const router = express.Router();

router.get("/stats", verifyToken, verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    const [totalHotels, totalUsers, allHotels] = await Promise.all([
      Hotel.countDocuments(),
      User.countDocuments({ role: "user" }),
      Hotel.find().lean(),
    ]);

    const allBookings = allHotels.flatMap((h: any) => h.bookings || []);
    const totalBookings = allBookings.length;
    const totalRevenue = allBookings
      .filter((b: any) => b.status !== "Cancelled")
      .reduce((sum: number, b: any) => sum + (b.totalCost || 0), 0);
    const confirmedBookings = allBookings.filter((b: any) => b.status === "Confirmed").length;
    const cancelledBookings = allBookings.filter((b: any) => b.status === "Cancelled").length;

    const recentBookings = allBookings
      .sort((a: any, b: any) => new Date(b.createdAt || b.checkIn).getTime() - new Date(a.createdAt || a.checkIn).getTime())
      .slice(0, 10)
      .map((b: any) => {
        const hotel = allHotels.find((h: any) => (h.bookings || []).some((hb: any) => hb._id?.toString() === b._id?.toString()));
        return { ...b, hotelName: (hotel as any)?.name || "Unknown" };
      });

    const topHotels = allHotels
      .map((h: any) => ({
        _id: h._id,
        name: h.name,
        city: h.city,
        totalBookings: h.bookings?.length || 0,
        revenue: (h.bookings || []).filter((b: any) => b.status !== "Cancelled").reduce((s: number, b: any) => s + (b.totalCost || 0), 0),
        rating: h.starRating,
      }))
      .sort((a: any, b: any) => b.revenue - a.revenue)
      .slice(0, 5);

    res.json({ totalHotels, totalUsers, totalBookings, totalRevenue, confirmedBookings, cancelledBookings, recentBookings, topHotels });
  } catch (error) {
    res.status(500).json({ message: "Error fetching stats" });
  }
});

router.get("/users", verifyToken, verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
});

router.get("/hotels", verifyToken, verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    const hotels = await Hotel.find().sort({ lastUpdated: -1 }).lean();
    res.json(hotels);
  } catch (error) {
    res.status(500).json({ message: "Error fetching hotels" });
  }
});

router.get("/bookings", verifyToken, verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    const hotels = await Hotel.find().lean();
    const bookings = hotels.flatMap((h: any) =>
      (h.bookings || []).map((b: any) => ({ ...b, hotelName: h.name, hotelCity: h.city }))
    );
    bookings.sort((a: any, b: any) => new Date(b.checkIn).getTime() - new Date(a.checkIn).getTime());
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching bookings" });
  }
});

router.delete("/hotels/:id", verifyToken, verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    await Hotel.findByIdAndDelete(req.params.id);
    res.json({ message: "Hotel deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting hotel" });
  }
});

router.delete("/users/:id", verifyToken, verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user" });
  }
});

router.patch("/users/:id/role", verifyToken, verifyAdmin, async (req: Request, res: Response): Promise<void> => {
  try {
    const { role } = req.body;
    if (!["user", "admin"].includes(role)) { res.status(400).json({ message: "Invalid role" }); return; }
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error updating role" });
  }
});

export default router;
