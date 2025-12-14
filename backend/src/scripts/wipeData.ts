import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User";
import Expense from "../models/Expense";
import Budget from "../models/Budget";
import connectDB from "../config/db";

dotenv.config();

const wipeData = async () => {
  try {
    await connectDB();
    console.log("-----------------------------------");
    console.log("⚠️  STARTING DATABASE WIPE...");
    console.log("-----------------------------------");

    // 1. Delete Expenses
    await Expense.deleteMany({});
    console.log("✅ Expenses Cleared.");

    // 2. Delete Budgets
    await Budget.deleteMany({});
    console.log("✅ Budgets Cleared.");

    // 3. Delete Users
    await User.deleteMany({});
    console.log("✅ Users Cleared.");

    console.log("-----------------------------------");
    console.log("✨ DATABASE IS NOW EMPTY ✨");
    console.log("-----------------------------------");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

wipeData();
