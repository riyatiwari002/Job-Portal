import express from "express";
import {
  applyJob,
  updateStatus,
  getApplications,
} from "../controllers/applicationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/apply", protect, applyJob);
router.put("/:id", protect, updateStatus);
router.get("/", protect, getApplications);

export default router;