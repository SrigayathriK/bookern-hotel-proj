import { Request, Response, NextFunction } from "express";
import User from "../models/user";

const verifyAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userId = (req as any).userId;
    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }
    const user = await User.findById(userId);
    if (!user || user.role !== "admin") {
      res.status(403).json({ message: "Forbidden: Admins only" });
      return;
    }
    next();
  } catch (error) {
    res.status(500).json({ message: "Error verifying admin" });
  }
};

export default verifyAdmin;
