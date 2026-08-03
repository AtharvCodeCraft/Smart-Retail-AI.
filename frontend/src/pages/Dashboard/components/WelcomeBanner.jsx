import { Sparkles } from "lucide-react";

export default function WelcomeBanner() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 p-10 shadow-2xl">

      <div className="absolute right-8 top-8 opacity-20">
        <Sparkles size={150} />
      </div>

      <div className="relative z-10">

        <p className="text-orange-100 text-sm font-semibold uppercase tracking-widest">
          Smart Retail AI
        </p>

        <h1 className="mt-3 text-5xl font-bold text-white">
          Welcome Back 👋
        </h1>

        <p className="mt-4 max-w-2xl text-orange-100 text-lg">
          Analyze products using Artificial Intelligence,
          monitor business growth,
          and generate powerful insights.
        </p>

      </div>

    </div>
  );
}