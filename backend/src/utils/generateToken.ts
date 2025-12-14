import jwt from "jsonwebtoken";
import { Response } from "express";

const generateToken = (res: Response, userId: unknown) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET as string, {
    expiresIn: "30d",
  });

  // Set JWT as an HTTP-Only cookie
  res.cookie("jwt", token, {
    httpOnly: true, // Prevent XSS attacks
    secure: process.env.NODE_ENV !== "development", // Use HTTPS in production
    sameSite: "strict", // Prevent CSRF attacks
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days in milliseconds
  });
};

export default generateToken;
