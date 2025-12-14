import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User";
import Expense from "../models/Expense";
import Budget from "../models/Budget";
import connectDB from "../config/db";

dotenv.config();

// Helper to get a date relative to today (to ensure charts always have data)
const getRelativeDate = (daysAgo: number) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date;
};

const seedData = async () => {
  try {
    await connectDB();
    console.log("🌱 STARTING DATA SEEDING...");

    // 1. Clear existing data
    await User.deleteMany({});
    await Expense.deleteMany({});
    await Budget.deleteMany({});
    console.log("🧹 Old data cleared.");

    // 2. Create Users
    const user1 = await User.create({
      name: "Demo User",
      email: "demo@finsight.com",
      password: "SecPass@123",
    });

    const user2 = await User.create({
      name: "Recruiter View",
      email: "guest@finsight.com",
      password: "GuesPass@123",
    });

    console.log("👤 Users created: Demo User & Recruiter View");

    // 3. Create Expenses for User 1 (Rich Data)
    const expenses1 = [
      {
        userId: user1._id,
        category: "Food",
        amount: 45,
        description: "Grocery Run",
        date: getRelativeDate(1),
      },
      {
        userId: user1._id,
        category: "Food",
        amount: 15,
        description: "Coffee",
        date: getRelativeDate(2),
      },
      {
        userId: user1._id,
        category: "Travel",
        amount: 120,
        description: "Uber Monthly Pass",
        date: getRelativeDate(3),
      },
      {
        userId: user1._id,
        category: "Utilities",
        amount: 80,
        description: "Internet Bill",
        date: getRelativeDate(5),
      },
      {
        userId: user1._id,
        category: "Entertainment",
        amount: 25,
        description: "Netflix & Spotify",
        date: getRelativeDate(7),
      },
      {
        userId: user1._id,
        category: "Health",
        amount: 50,
        description: "Gym Membership",
        date: getRelativeDate(10),
      },
      {
        userId: user1._id,
        category: "Food",
        amount: 60,
        description: "Dinner Date",
        date: getRelativeDate(12),
      },
      {
        userId: user1._id,
        category: "Other",
        amount: 100,
        description: "New Keyboard",
        date: getRelativeDate(15),
      },
    ];

    // Create Expenses for User 2 (Simpler Data)
    const expenses2 = [
      {
        userId: user2._id,
        category: "Travel",
        amount: 300,
        description: "Flight Booking",
        date: getRelativeDate(2),
      },
      {
        userId: user2._id,
        category: "Food",
        amount: 20,
        description: "Lunch",
        date: getRelativeDate(4),
      },
    ];

    await Expense.insertMany([...expenses1, ...expenses2]);
    console.log("💸 Expenses added.");

    // 4. Create Budgets
    const budgets1 = [
      { userId: user1._id, category: "Food", limit: 500, period: "Monthly" },
      { userId: user1._id, category: "Travel", limit: 200, period: "Monthly" },
      {
        userId: user1._id,
        category: "Entertainment",
        limit: 100,
        period: "Monthly",
      },
    ];

    const budgets2 = [
      { userId: user2._id, category: "Travel", limit: 1000, period: "Monthly" },
    ];

    await Budget.insertMany([...budgets1, ...budgets2]);
    console.log("📊 Budgets set.");

    console.log("-----------------------------------");
    console.log("✅ SEEDING COMPLETE!");
    console.log("-----------------------------------");
    console.log("User 1: demo@finsight.com / SecPass@123");
    console.log("User 2: guest@finsight.com / GuesPass@123");
    console.log("-----------------------------------");

    process.exit();
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
};

seedData();
