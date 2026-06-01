import Hotel from "../models/hotel";
import { sampleHotels } from "./hotelData";

const SEED_USER_ID = "000000000000000000000001";

export const seedHotels = async (): Promise<void> => {
  try {
    const existingCount = await Hotel.countDocuments();

    if (existingCount >= 50) {
      console.log(`ℹ️  Database already has ${existingCount} hotels — skipping seed.`);
      return;
    }

    if (existingCount > 0 && existingCount < 50) {
      console.log(`🔄 Only ${existingCount} hotels found — refreshing with full dataset...`);
      await Hotel.deleteMany({ userId: SEED_USER_ID });
    } else {
      console.log("🌱 No hotels found — seeding sample hotels...");
    }

    const hotelsToInsert = sampleHotels.map((hotel) => ({
      ...hotel,
      userId: SEED_USER_ID,
      lastUpdated: new Date(),
      bookings: [],
      reviews: [],
    }));

    await Hotel.insertMany(hotelsToInsert);
    console.log(`✅ Successfully seeded ${hotelsToInsert.length} hotels across all categories!`);
  } catch (error) {
    console.error("❌ Error seeding hotels:", error);
  }
};
