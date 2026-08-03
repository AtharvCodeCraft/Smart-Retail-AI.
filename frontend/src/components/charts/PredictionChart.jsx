import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", predictions: 25 },
  { day: "Tue", predictions: 40 },
  { day: "Wed", predictions: 32 },
  { day: "Thu", predictions: 58 },
  { day: "Fri", predictions: 65 },
  { day: "Sat", predictions: 50 },
  { day: "Sun", predictions: 72 },
];

export default function PredictionChart() {
  return (
    <div className="rounded-3xl border border-slate-700 bg-slate-900/70 p-6 shadow-xl">

      <h2 className="mb-6 text-xl font-bold text-white">
        Weekly Predictions
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="orangeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F97316" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#F97316" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke="#334155" />

          <XAxis dataKey="day" stroke="#94A3B8" />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="predictions"
            stroke="#F97316"
            fill="url(#orangeGradient)"
            strokeWidth={3}
          />

        </AreaChart>
      </ResponsiveContainer>

    </div>
  );
}