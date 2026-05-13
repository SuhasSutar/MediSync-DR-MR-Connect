import express from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import {
  createAppointment,
  getAppointments,
  updateAppointment
} from "../controllers/appointmentsController.js";

const router = express.Router();

router.get("/", requireAuth, asyncHandler(getAppointments));
router.post("/", requireAuth, asyncHandler(createAppointment));
router.put("/:id", requireAuth, asyncHandler(updateAppointment));

export default router;
