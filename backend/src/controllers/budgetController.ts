import { Request, Response } from "express";
import Budget from "../models/Budget";

// @desc    Set or Update a Budget
// @route   POST /api/budgets
// @access  Private
export const addBudget = async (req: Request, res: Response) => {
  try {
    const { category, limit, period } = req.body;
    const user = (req as any).user;

    // Check if a budget for this category already exists for this user
    const existingBudget = await Budget.findOne({
      userId: user._id,
      category: category,
    });

    if (existingBudget) {
      // Update existing budget
      existingBudget.limit = limit;
      existingBudget.period = period || "Monthly";
      const updatedBudget = await existingBudget.save();
      res.status(200).json(updatedBudget);
    } else {
      // Create new budget
      const budget = await Budget.create({
        userId: user._id,
        category,
        limit,
        period: period || "Monthly",
      });
      res.status(201).json(budget);
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all budgets
// @route   GET /api/budgets
// @access  Private
export const getBudgets = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const budgets = await Budget.find({ userId: user._id });
    res.status(200).json(budgets);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
