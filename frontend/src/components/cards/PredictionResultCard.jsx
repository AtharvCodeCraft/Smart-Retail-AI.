import { CheckCircle2 } from "lucide-react";

export default function PredictionResultCard() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 backdrop-blur-xl p-6">

      <h2 className="text-2xl font-bold">
        AI Prediction Result
      </h2>

      <div className="mt-8 flex items-center gap-5">

        <CheckCircle2
          className="text-green-400"
          size={60}
        />

        <div>

          <h3 className="text-3xl font-bold">
            Sneaker
          </h3>

          <p className="text-slate-400 mt-2">
            Confidence : 96.82%
          </p>

        </div>

      </div>

      <div className="mt-8">

        <div className="flex justify-between mb-2">

          <span>Confidence</span>

          <span>96%</span>

        </div>

        <div className="h-3 rounded-full bg-slate-800">

          <div className="h-full w-[96%] rounded-full bg-gradient-to-r from-orange-500 to-amber-500"></div>

        </div>

      </div>

    </div>
  );
}