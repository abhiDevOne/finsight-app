"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/login");
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center">
          {/* Logo */}
          <div className="flex shrink-0 items-center">
            <Link
              href="/dashboard"
              className="text-2xl font-bold text-blue-600"
            >
              FinSight
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <Link
              href="/dashboard"
              className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md font-medium"
            >
              Dashboard
            </Link>
            <Link
              href="/expenses"
              className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md font-medium"
            >
              Expenses
            </Link>
            <Link
              href="/budgets"
              className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md font-medium"
            >
              Budgets
            </Link>
          </div>

          {/* Logout Button */}
          <div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
