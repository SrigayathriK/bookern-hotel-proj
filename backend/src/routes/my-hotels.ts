import express, { Request, Response } from "express";
import multer from "multer";
import cloudinary from "cloudinary";
import Hotel from "../models/hotel";
import verifyToken from "../middleware/auth";

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

const uploadToCloudinary = async (files: Express.Multer.File[]): Promise<string[]> => {
  if (!process.env.CLOUDINARY_CLOUD_NAME) return [];
  cloudinary.v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  return Promise.all(
    files.map((img) =>
      new Promise<string>((resolve, reject) => {
        const stream = cloudinary.v2.uploader.upload_stream(
          { folder: "bookern_hotels" },
          (error, result) => { if (error) reject(error); else resolve(result!.secure_url); }
        );
        stream.end(img.buffer);
      })
    )
  );
};

// GET my hotels
router.get("/", verifyToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const hotels = await Hotel.find({ userId: (req as any).userId }).sort({ lastUpdated: -1 });
    res.json(hotels);
  } catch (error) {
    res.status(500).json({ message: "Error fetching hotels" });
  }
});

// GET single hotel
router.get("/:id", verifyToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const hotel = await Hotel.findOne({ _id: req.params.id, userId: (req as any).userId });
    if (!hotel) { res.status(404).json({ message: "Hotel not found" }); return; }
    res.json(hotel);
  } catch (error) {
    res.status(500).json({ message: "Error fetching hotel" });
  }
});

// POST create hotel
router.post("/", verifyToken, upload.array("imageFiles", 10), async (req: Request, res: Response): Promise<void> => {
  try {
    const imageFiles = (req.files as Express.Multer.File[]) || [];
    const body = req.body;
    let imageUrls: string[] = [];

    if (imageFiles.length > 0) {
      try { imageUrls = await uploadToCloudinary(imageFiles); } catch (_) {}
    }

    if (body.imageUrls) {
      const extra = Array.isArray(body.imageUrls) ? body.imageUrls : [body.imageUrls];
      imageUrls = [...imageUrls, ...extra.filter((u: string) => u && u.startsWith("http"))];
    }

    const facilities = Array.isArray(body.facilities)
      ? body.facilities
      : body.facilities ? [body.facilities] : [];

    const hotel = new Hotel({
      name: body.name,
      city: body.city,
      country: body.country,
      description: body.description,
      type: body.type,
      pricePerNight: Number(body.pricePerNight),
      starRating: Number(body.starRating),
      adultCount: Number(body.adultCount) || 1,
      childCount: Number(body.childCount) || 0,
      facilities,
      imageUrls,
      userId: (req as any).userId,
      lastUpdated: new Date(),
    });

    await hotel.save();
    res.status(201).json(hotel);
  } catch (error) {
    console.error("Create hotel error:", error);
    res.status(500).json({ message: "Error creating hotel" });
  }
});

// PUT update hotel
router.put("/:id", verifyToken, upload.array("imageFiles", 10), async (req: Request, res: Response): Promise<void> => {
  try {
    const hotel = await Hotel.findOne({ _id: req.params.id, userId: (req as any).userId });
    if (!hotel) { res.status(404).json({ message: "Hotel not found" }); return; }

    const imageFiles = (req.files as Express.Multer.File[]) || [];
    const body = req.body;
    let imageUrls: string[] = hotel.imageUrls || [];

    if (imageFiles.length > 0) {
      try { const newUrls = await uploadToCloudinary(imageFiles); imageUrls = [...imageUrls, ...newUrls]; } catch (_) {}
    }

    if (body.imageUrls) {
      const extra = Array.isArray(body.imageUrls) ? body.imageUrls : [body.imageUrls];
      imageUrls = [...imageUrls, ...extra.filter((u: string) => u && u.startsWith("http"))];
    }

    const facilities = Array.isArray(body.facilities)
      ? body.facilities
      : body.facilities ? [body.facilities] : hotel.facilities;

    hotel.name = body.name || hotel.name;
    hotel.city = body.city || hotel.city;
    hotel.country = body.country || hotel.country;
    hotel.description = body.description || hotel.description;
    hotel.type = body.type || hotel.type;
    hotel.pricePerNight = Number(body.pricePerNight) || hotel.pricePerNight;
    hotel.starRating = Number(body.starRating) || hotel.starRating;
    hotel.adultCount = Number(body.adultCount) || hotel.adultCount;
    hotel.childCount = Number(body.childCount) !== undefined ? Number(body.childCount) : hotel.childCount;
    hotel.facilities = facilities;
    hotel.imageUrls = imageUrls;
    hotel.lastUpdated = new Date();

    await hotel.save();
    res.json(hotel);
  } catch (error) {
    console.error("Update hotel error:", error);
    res.status(500).json({ message: "Error updating hotel" });
  }
});

// DELETE hotel
router.delete("/:id", verifyToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const hotel = await Hotel.findOneAndDelete({ _id: req.params.id, userId: (req as any).userId });
    if (!hotel) { res.status(404).json({ message: "Hotel not found" }); return; }
    res.json({ message: "Hotel deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting hotel" });
  }
});

export default router;
