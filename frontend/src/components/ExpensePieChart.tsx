"use client";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

// Registering the necessary Chart.js modules
ChartJS.register(ArcElement, Tooltip, Legend);

interface ExpenseSummary {
  category: string;
  totalAmount: number;
}

interface Props {
  data: ExpenseSummary[];
}

export default function ExpensePieChart({ data }: Props) {
  // Prepare Chart Data Structure
  const chartData = {
    labels: data.map((item) => item.category),
    datasets: [
      {
        label: "Expenses ($)",
        data: data.map((item) => item.totalAmount),
        backgroundColor: [
          "#1ad993", // Cyan
          "#FBBF24", // Orange
          "#0fca90", // Green
          "#e1b420", // Yellow
          "#8951e7", // Violet
          "#f13d3d", // Red
        ],
        borderColor: "#ffffff",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
      title: {
        display: true,
        text: "Spending by Category",
      },
    },
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white p-4 rounded-lg shadow">
      <h3 className="text-lg font-bold text-gray-700 mb-4 text-center">
        Monthly Breakdown
      </h3>
      {data.length > 0 ? (
        <Pie data={chartData} options={options} />
      ) : (
        <p className="text-center text-gray-500 py-10">No data to display</p>
      )}
    </div>
  );
}
