import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { getDashboardAnalytics } from "../../../services/analyticsService";

const COLORS = [
  "#F97316",
  "#EA580C",
  "#FB923C",
  "#FDBA74",
  "#FACC15",
  "#22C55E",
  "#3B82F6",
];

export default function CategoryChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadChart();
  }, []);

  async function loadChart() {
    try {
      const result = await getDashboardAnalytics();
      setData(result.category_chart || []);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="mb-6 text-2xl font-bold text-white">
        Category Distribution
      </h2>

      {data.length === 0 ? (
        <div className="flex h-72 items-center justify-center text-slate-400">
          No prediction data available
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              outerRadius={110}
              label
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>
        </ResponsiveContainer>
      )}

    </div>
  );
}