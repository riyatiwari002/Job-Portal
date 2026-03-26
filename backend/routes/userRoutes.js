import express from "express";
import { getUsers, blockUser } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getUsers);
router.put("/block/:id", protect, blockUser);

export default router;