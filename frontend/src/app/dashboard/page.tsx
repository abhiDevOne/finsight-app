"use client";
import { useEffect, useState } from "react";
import api from "@/utils/api";
import Navbar from "@/components/Navbar";
import ExpensePieChart from "@/components/ExpensePieChart";

interface Expense {
  _id: string;
  category: string;
  amount: number;
  date: string;
  description: string;
}

interface SummaryData {
  category: string;
  totalAmount: number;
}

export default function Dashboard() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [summary, setSummary] = useState<SummaryData[]>([]); // State for Chart Data
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Recent Expenses
        const expenseRes = await api.get("/expenses");
        setExpenses(expenseRes.data);

        // ✅ Get dynamic Month/Year
        const now = new Date();
        const currentMonth = now.getMonth() + 1; // JS months are 0-indexed
        const currentYear = now.getFullYear();

        // Pass dynamic dates to API
        const analyticsRes = await api.get(
          `/analytics/summary?month=${currentMonth}&year=${currentYear}`
        );
        setSummary(analyticsRes.data);
      } catch (err: any) {
        setError("Failed to load data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Financial Overview
          </h1>
          <a
            href="/add-expense"
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow"
          >
            + Add Expense
          </a>
        </div>

        {loading && <p className="text-blue-600">Loading...</p>}
        {error && <p className="text-red-600">{error}</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* LEFT COLUMN: The Pie Chart */}
            <div className="md:col-span-1">
              <ExpensePieChart data={summary} />
            </div>

            {/* RIGHT COLUMN: The Transaction List */}
            <div className="md:col-span-2 bg-white shadow overflow-hidden sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                  Recent Transactions
                </h3>
              </div>
              <ul className="divide-y divide-gray-200">
                {expenses.length === 0 ? (
                  <li className="px-4 py-4 text-gray-500">
                    No expenses found.
                  </li>
                ) : (
                  expenses.map((expense) => (
                    <li
                      key={expense._id}
                      className="px-4 py-4 sm:px-6 hover:bg-gray-50"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <p className="text-sm font-medium text-blue-600 truncate">
                            {expense.category}
                          </p>
                          <p className="text-sm text-gray-500">
                            {expense.description}
                          </p>
                        </div>
                        <div className="flex flex-col items-end">
                          <p className="text-sm font-bold text-gray-900">
                            ${expense.amount}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(expense.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
