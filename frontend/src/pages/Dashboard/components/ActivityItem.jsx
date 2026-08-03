import { CheckCircle2 } from "lucide-react";

export default function ActivityItem({
  product,
  category,
  confidence,
  time,
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-slate-800 p-4 transition hover:border-orange-500/40">

      <div className="flex items-center gap-4">
        <div className="rounded-xl bg-orange-500/20 p-3">
          <CheckCircle2 className="text-orange-400" />
        </div>

        <div>
          <h3 className="font-semibold text-white">
            {product}
          </h3>

          <p className="text-sm text-slate-400">
            {category}
          </p>
        </div>
      </div>

      <div className="text-right">
        <p className="font-bold text-green-400">
          {confidence}
        </p>

        <p className="text-sm text-slate-500">
          {time}
        </p>
      </div>

    </div>
  );
}