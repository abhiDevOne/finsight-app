"use client";
import { useEffect, useState } from "react";
import api from "@/utils/api";
import Navbar from "@/components/Navbar";

interface Budget {
  _id: string;
  category: string;
  limit: number;
  period: string;
}

export default function BudgetsPage() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [formData, setFormData] = useState({
    category: "Food",
    limit: "",
    period: "Monthly",
  });
  const [message, setMessage] = useState("");

  // Fixed categories (Same as Add Expense)
  const categories = [
    "Food",
    "Travel",
    "Utilities",
    "Entertainment",
    "Health",
    "Other",
  ];

  const fetchBudgets = async () => {
    try {
      const { data } = await api.get("/budgets");
      setBudgets(data);
    } catch (err) {
      console.error("Failed to load budgets");
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/budgets", {
        ...formData,
        limit: Number(formData.limit),
      });
      setMessage("Budget set successfully!");

      // ✅ Reset the form to default values
      setFormData({
        category: "Food",
        limit: "",
        period: "Monthly",
      });

      fetchBudgets(); // Refresh the list instantly
      // Clear message after 3 seconds
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setMessage("Failed to set budget.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Budget Management
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* COLUMN 1: Set Budget Form */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Set a New Budget
            </h2>

            {message && (
              <div
                className={`p-3 rounded mb-4 ${
                  message.includes("success")
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Category
                </label>
                <select
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Limit Amount ($)
                </label>
                <input
                  type="number"
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  value={formData.limit}
                  onChange={(e) =>
                    setFormData({ ...formData, limit: e.target.value })
                  }
                  placeholder="e.g. 500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                Save Budget
              </button>
            </form>
          </div>

          {/* COLUMN 2: Existing Budgets List */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Active Budgets
            </h2>
            {budgets.length === 0 ? (
              <p className="text-gray-500">No budgets set yet.</p>
            ) : (
              budgets.map((budget) => (
                <div
                  key={budget._id}
                  className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500 flex justify-between items-center"
                >
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {budget.category}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {budget.period} Limit
                    </p>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">
                    ${budget.limit}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
