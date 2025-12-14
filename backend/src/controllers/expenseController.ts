import { Request, Response } from "express";
import Expense from "../models/Expense";

// @desc    Create new expense
// @route   POST /api/expenses
// @access  Private
export const addExpense = async (req: Request, res: Response) => {
  try {
    const { amount, category, date, description } = req.body;

    // Cast req to 'any' to bypass TypeScript check
    const user = (req as any).user;

    const expense = await Expense.create({
      userId: user._id,
      amount,
      category,
      date,
      description,
    });

    res.status(201).json(expense);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all user expenses
// @route   GET /api/expenses
// @access  Private
export const getExpenses = async (req: Request, res: Response) => {
  try {
    // Cast req to 'any' to bypass TypeScript check
    const user = (req as any).user;

    const expenses = await Expense.find({ userId: user._id }).sort({
      date: -1,
    });
    res.status(200).json(expenses);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete expense
// @route   DELETE /api/expenses/:id
// @access  Private
export const deleteExpense = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      res.status(404).json({ message: "Expense not found" });
      return;
    }

    // Check if user owns the expense (Security Check)
    const user = (req as any).user;
    if (expense.userId.toString() !== user._id.toString()) {
      res.status(401).json({ message: "User not authorized" });
      return;
    }

    await expense.deleteOne();

    res.status(200).json({ message: "Expense removed" });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single expense by ID
// @route   GET /api/expenses/:id
// @access  Private
export const getExpenseById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      res.status(404).json({ message: "Expense not found" });
      return;
    }

    // Security Check
    const user = (req as any).user;
    if (expense.userId.toString() !== user._id.toString()) {
      res.status(401).json({ message: "Not authorized" });
      return;
    }

    res.status(200).json(expense);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update expense
// @route   PUT /api/expenses/:id
// @access  Private
export const updateExpense = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      res.status(404).json({ message: "Expense not found" });
      return;
    }

    // Security Check
    const user = (req as any).user;
    if (expense.userId.toString() !== user._id.toString()) {
      res.status(401).json({ message: "Not authorized" });
      return;
    }

    // Update fields
    expense.amount = req.body.amount || expense.amount;
    expense.category = req.body.category || expense.category;
    expense.date = req.body.date || expense.date;
    expense.description = req.body.description || expense.description;

    const updatedExpense = await expense.save();
    res.status(200).json(updatedExpense);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
