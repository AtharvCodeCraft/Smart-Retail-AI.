import { Smile } from "lucide-react";

export default function SentimentResult() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl">

      <Smile
        size={55}
        className="text-green-400"
      />

      <h2 className="mt-6 text-3xl font-bold">

        Positive 😊

      </h2>

      <p className="mt-3 text-slate-400">

        Confidence : 96%

      </p>

    </div>
  );
}