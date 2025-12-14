import { Request, Response } from "express";
import Expense from "../models/Expense";
import mongoose from "mongoose";

// @desc    Get Expense Summary (Grouped by Category)
// @route   GET /api/analytics/summary?month=10&year=2023
// @access  Private
export const getExpenseSummary = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { month, year } = req.query;

    // Calculate Start and End Date for the requested month : Javascript months are 0-indexed (0 = Jan, 11 = Dec)
    const startObj = new Date(Number(year), Number(month) - 1, 1);
    const endObj = new Date(Number(year), Number(month), 0, 23, 59, 59);

    // Run the Aggregation Pipeline
    const summary = await Expense.aggregate([
      {
        // Filter expenses by User AND Date Range
        $match: {
          userId: user._id,
          date: {
            $gte: startObj,
            $lte: endObj,
          },
        },
      },
      {
        // Group by Category and Sum the 'amount' field
        $group: {
          _id: "$category", // Group by the "category" field
          totalAmount: { $sum: "$amount" }, // Calculate sum
          count: { $sum: 1 }, // Count number of transactions
        },
      },
      {
        // Clean up the output format
        $project: {
          category: "$_id",
          totalAmount: 1,
          count: 1,
          _id: 0,
        },
      },
    ]);

    res.status(200).json(summary);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
