import { Router } from "express";
import {
  getAllSongs,
  getFeaturedSongs,
  getMadeForYouSongs,
  getTrendingSongs,
} from "../controller/songController.js";
import { protectRoute, requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();

//only admin can access all the songs in the admin dashboard
router.get("/", protectRoute, requireAdmin, getAllSongs);

//normal users can access featured, made for you, and trending songs
router.get("/featured", getFeaturedSongs);
router.get("/made-for-you", getMadeForYouSongs);
router.get("/trending", getTrendingSongs);

export default router;
