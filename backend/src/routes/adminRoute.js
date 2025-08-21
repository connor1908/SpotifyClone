import { Router } from "express";
import { protectRoute, requireAdmin } from "../middleware/authMiddleware.js";
import {
  checkAdmin,
  createAlbum,
  createSong,
  deleteAlbum,
  deleteSong,
} from "../controller/adminController.js";

const router = Router();

//first protect the route and then check if user is admin
router.use(protectRoute, requireAdmin);

//then run the admin specific routes
router.get("/check", checkAdmin);

router.post("/songs", createSong);
router.delete("/songs/:id", deleteSong);

router.post("/albums", createAlbum);
router.delete("/albums/:id", deleteAlbum);

export default router;
