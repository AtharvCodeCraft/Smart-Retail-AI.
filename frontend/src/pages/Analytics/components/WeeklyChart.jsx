import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", value: 40 },
  { day: "Tue", value: 55 },
  { day: "Wed", value: 30 },
  { day: "Thu", value: 72 },
  { day: "Fri", value: 64 },
  { day: "Sat", value: 85 },
  { day: "Sun", value: 95 },
];

export default function WeeklyChart() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 backdrop-blur-xl p-6">

      <h2 className="mb-6 text-2xl font-bold">
        Weekly Predictions
      </h2>

      <ResponsiveContainer width="100%" height={300}>

        <AreaChart data={data}>

          <defs>

            <linearGradient id="gradient">

              <stop offset="5%" stopColor="#F97316" stopOpacity={0.8} />

              <stop offset="95%" stopColor="#F97316" stopOpacity={0} />

            </linearGradient>

          </defs>

          <CartesianGrid stroke="#334155" />

          <XAxis
            dataKey="day"
            stroke="#94A3B8"
          />

          <Tooltip />

          <Area
            dataKey="value"
            stroke="#F97316"
            fill="url(#gradient)"
            strokeWidth={3}
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>
  );
}