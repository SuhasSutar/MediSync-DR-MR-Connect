import express from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { getDoctors } from "../controllers/doctorsController.js";

const router = express.Router();

router.get("/", requireAuth, asyncHandler(getDoctors));

export default router;
