"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import api from "@/utils/api";
import Navbar from "@/components/Navbar";

export default function EditExpense() {
  const router = useRouter();
  const params = useParams(); // Get the ID from the URL
  const { id } = params;

  const [formData, setFormData] = useState({
    amount: "",
    category: "Food",
    date: "",
    description: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = [
    "Food",
    "Travel",
    "Utilities",
    "Entertainment",
    "Health",
    "Other",
  ];

  // 1. Load existing data
  useEffect(() => {
    const fetchExpense = async () => {
      try {
        const { data } = await api.get(`/expenses/${id}`);
        // Format date to YYYY-MM-DD for the input field
        const formattedDate = new Date(data.date).toISOString().split("T")[0];
        setFormData({
          amount: data.amount,
          category: data.category,
          date: formattedDate,
          description: data.description,
        });
      } catch (err) {
        setError("Failed to load expense details");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchExpense();
  }, [id]);

  // 2. Submit changes
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put(`/expenses/${id}`, {
        ...formData,
        amount: Number(formData.amount),
      });
      router.push("/expenses"); // Go back to the list
    } catch (err: any) {
      setError("Failed to update expense");
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow">
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Edit Expense
          </h2>

          {error && <div className="text-red-500 text-center">{error}</div>}

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="rounded-md shadow-sm -space-y-px">
              {/* Amount */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Amount ($)
                </label>
                <input
                  type="number"
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                />
              </div>

              {/* Category */}
              <div className="mb-4">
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

              {/* Date */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Date
                </label>
                <input
                  type="date"
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                />
              </div>

              {/* Description */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700">
                  Description
                </label>
                <input
                  type="text"
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              Update Expense
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
