import express from "express";
import { addBudget, getBudgets } from "../controllers/budgetController";
import { protect } from "../middleware/authMiddleware";

const router = express.Router();

router.route("/").post(protect, addBudget).get(protect, getBudgets);

export default router;
