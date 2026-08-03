import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", value: 35 },
  { day: "Tue", value: 52 },
  { day: "Wed", value: 41 },
  { day: "Thu", value: 65 },
  { day: "Fri", value: 78 },
  { day: "Sat", value: 84 },
  { day: "Sun", value: 72 },
];

export default function WeeklyChart() {
  return (
    <div className="rounded-3xl border border-white/5 bg-slate-900 p-6">
      <h2 className="mb-6 text-2xl font-bold text-white">
        Weekly Predictions
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="orangeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F97316" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke="#334155" />
          <XAxis dataKey="day" stroke="#94A3B8" />
          <YAxis stroke="#94A3B8" />
          <Tooltip />

          <Area
            dataKey="value"
            stroke="#F97316"
            fill="url(#orangeGradient)"
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}