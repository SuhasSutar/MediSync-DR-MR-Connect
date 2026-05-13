import express from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { getNotifications } from "../controllers/notificationsController.js";

const router = express.Router();

router.get("/", requireAuth, asyncHandler(getNotifications));

export default router;
