import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/db";
import userRoutes from "./routes/userRoutes";
import expenseRoutes from "./routes/expenseRoutes";
import budgetRoutes from "./routes/budgetRoutes";
import analyticsRoutes from "./routes/analyticsRoutes";

dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(express.json()); // Allows to read JSON bodies
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); // Allows to read the HttpOnly cookie
app.use(
  cors({
    origin: "http://localhost:3000", // Local Server or Frontend URL from deployment
    credentials: true, // Allow cookies to be sent
  })
);

const PORT = process.env.PORT || 5000;

// Routes
app.use("/api/auth", userRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/analytics", analyticsRoutes);

app.get("/", (req, res) => {
  res.send("FinSight Backend is Running! 🚀");
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
