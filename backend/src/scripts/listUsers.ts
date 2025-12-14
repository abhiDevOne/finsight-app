import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User";
import connectDB from "../config/db";

dotenv.config();

const listUsers = async () => {
  try {
    await connectDB();
    console.log("-----------------------------------");
    console.log("📊 FETCHING REGISTERED USERS...");
    console.log("-----------------------------------");

    const users = await User.find({});

    if (users.length === 0) {
      console.log("🚫 No users found.");
    } else {
      // Print a clean users table
      console.table(
        users.map((user) => ({
          ID: user._id.toString(),
          Name: user.name,
          Email: user.email,
          Joined: user.createdAt.toISOString().split("T")[0],
        }))
      );
    }

    console.log(`\nTotal Users: ${users.length}`);
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

listUsers();
