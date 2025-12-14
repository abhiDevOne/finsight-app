import express from "express";
import { getExpenseSummary } from "../controllers/analyticsController";
import { protect } from "../middleware/authMiddleware";

const router = express.Router();

router.get("/summary", protect, getExpenseSummary);

export default router;
