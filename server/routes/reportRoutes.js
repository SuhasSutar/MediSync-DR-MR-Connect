import express from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { getReports } from "../controllers/reportsController.js";

const router = express.Router();

router.get("/", requireAuth, asyncHandler(getReports));

export default router;
