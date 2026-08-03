import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", value: 120 },
  { month: "Feb", value: 140 },
  { month: "Mar", value: 180 },
  { month: "Apr", value: 220 },
  { month: "May", value: 210 },
  { month: "Jun", value: 260 },
];

export default function MonthlyChart() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 backdrop-blur-xl p-6">

      <h2 className="mb-6 text-2xl font-bold">
        Monthly Trend
      </h2>

      <ResponsiveContainer width="100%" height={300}>

        <BarChart data={data}>

          <CartesianGrid stroke="#334155" />

          <XAxis
            dataKey="month"
            stroke="#94A3B8"
          />

          <Tooltip />

          <Bar
            dataKey="value"
            fill="#F97316"
            radius={[10,10,0,0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}