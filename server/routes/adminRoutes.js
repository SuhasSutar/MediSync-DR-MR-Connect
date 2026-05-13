import express from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { getMedicalRepresentatives, getUsers } from "../controllers/adminController.js";

const router = express.Router();

router.get("/users", requireAuth, asyncHandler(getUsers));
router.get("/medical-representatives", requireAuth, asyncHandler(getMedicalRepresentatives));

export default router;
