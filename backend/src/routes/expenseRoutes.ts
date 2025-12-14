import express from "express";
import {
  addExpense,
  getExpenses,
  deleteExpense,
  getExpenseById,
  updateExpense,
} from "../controllers/expenseController";
import { protect } from "../middleware/authMiddleware";

const router = express.Router();

// The 'protect' middleware runs first. If it passes, addExpense/getExpenses runs.
router.route("/").post(protect, addExpense).get(protect, getExpenses);

// The "ID" route handles GET (Read one), DELETE, and PUT (Update)
router
  .route("/:id")
  .get(protect, getExpenseById)
  .delete(protect, deleteExpense)
  .put(protect, updateExpense);

export default router;
