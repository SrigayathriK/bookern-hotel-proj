import express, { Request, Response } from "express";
import User from "../models/user";
import verifyToken from "../middleware/auth";
import bcrypt from "bcryptjs";

const router = express.Router();

router.get("/me", verifyToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById((req as any).userId).select("-password");
    if (!user) { res.status(404).json({ message: "User not found" }); return; }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user" });
  }
});

router.put("/me", verifyToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const { firstName, lastName, email, city, country, currentPassword, newPassword } = req.body;
    const user = await User.findById((req as any).userId);
    if (!user) { res.status(404).json({ message: "User not found" }); return; }

    if (newPassword) {
      if (!currentPassword) { res.status(400).json({ message: "Current password required" }); return; }
      const isMatch = await bcrypt.compare(currentPassword, user.password);
      if (!isMatch) { res.status(400).json({ message: "Current password is incorrect" }); return; }
      user.password = newPassword;
    }

    if (firstName) user.firstName = firstName;
    if (lastName) user.lastName = lastName;
    if (email) user.email = email;
    if (city) user.city = city;
    if (country) user.country = country;

    await user.save();
    const updated = await User.findById((req as any).userId).select("-password");
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating user" });
  }
});

export default router;
