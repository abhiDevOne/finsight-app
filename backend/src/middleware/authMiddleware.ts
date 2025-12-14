import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import User from "../models/User";

interface DecodedToken {
  userId: string;
}

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let token;

  // Read the JWT from the 'jwt' cookie
  token = req.cookies.jwt;

  if (token) {
    try {
      // 1. Verify token
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET as string
      ) as DecodedToken;

      // 2. Find user by ID (exclude password) and attach to request
      /*
        We use 'as any' briefly here if TS complains, but the type definition should catch it.
        req.user = (await User.findById(decoded.userId).select("-password")) as any;
      */

      (req as any).user = await User.findById(decoded.userId).select(
        "-password"
      );

      next();
    } catch (error) {
      res.status(401).json({ message: "🛑 Not authorized, token failed" });
    }
  } else {
    res.status(401).json({ message: "🛑 Not authorized, no token" });
  }
};
