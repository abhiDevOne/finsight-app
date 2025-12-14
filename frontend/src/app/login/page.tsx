"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/utils/api";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // 1. Call the backend
      const { data } = await api.post("/auth/login", { email, password });

      console.log("Login Success:", data);

      // 2. Redirect to Dashboard
      router.push("/dashboard");
    } catch (err: any) {
      // Handle errors
      setError(err.response?.data?.message || "Login failed");
    }
  };

  // Helper to pre-fill data when clicking the demo credentials
  const fillDemo = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 relative">
      {/* Back to Home Link */}
      <Link
        href="/"
        className="absolute top-8 left-8 text-blue-600 hover:text-blue-800 font-semibold flex items-center transition-colors"
      >
        ← Back to Home
      </Link>

      <div className="w-full max-w-md">
        <div className="rounded-lg bg-white p-8 shadow-lg transition-colors duration-200">
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">
            FinSight Login
          </h2>

          {error && (
            <div className="mb-4 rounded bg-red-100 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="mb-2 block text-sm font-bold text-gray-700">
                Email
              </label>
              <input
                type="email"
                className="w-full rounded border px-3 py-2 text-gray-700 focus:border-blue-500 focus:outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-6">
              <label className="mb-2 block text-sm font-bold text-gray-700">
                Password
              </label>
              <input
                type="password"
                className="w-full rounded border px-3 py-2 text-gray-700 focus:border-blue-500 focus:outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full rounded bg-blue-600 px-4 py-2 font-bold text-white hover:bg-blue-700 focus:outline-none"
            >
              Sign In
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link href="/register" className="text-blue-600 hover:underline">
              Register
            </Link>
          </p>
        </div>

        {/* DEMO CREDENTIALS BOX */}
        <div className="mt-6 rounded-lg bg-blue-50 border border-blue-100 p-4 text-sm text-gray-600">
          <p className="font-bold text-gray-800 mb-2 text-center">
            Try Demo Accounts:
          </p>
          <div className="space-y-2">
            {/* User 1 */}
            <div
              onClick={() => fillDemo("demo@finsight.com", "SecPass@123")}
              className="flex justify-between items-center p-2 bg-white rounded border border-gray-200 cursor-pointer hover:border-blue-400 transition"
              title="Click to autofill"
            >
              <div>
                <span className="font-semibold block text-gray-800">
                  Demo User
                </span>
                <span className="text-xs">demo@finsight.com</span>
              </div>
              <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                SecPass@123
              </span>
            </div>

            {/* User 2 */}
            <div
              onClick={() => fillDemo("guest@finsight.com", "GuesPass@123")}
              className="flex justify-between items-center p-2 bg-white rounded border border-gray-200 cursor-pointer hover:border-blue-400 transition"
              title="Click to autofill"
            >
              <div>
                <span className="font-semibold block text-gray-800">
                  Recruiter View
                </span>
                <span className="text-xs">guest@finsight.com</span>
              </div>
              <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                GuesPass@123
              </span>
            </div>
          </div>
          <p className="text-xs text-center mt-2 text-gray-500">
            (Click an account to autofill details)
          </p>
        </div>
      </div>
    </div>
  );
}
