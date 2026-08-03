export default function Insights() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white">
        AI Insights
      </h2>

      <div className="mt-6 space-y-4">

        <div className="rounded-xl bg-slate-800 p-4">
          📈 Product predictions increased by 18% this week.
        </div>

        <div className="rounded-xl bg-slate-800 p-4">
          🎯 Average AI confidence reached 96%.
        </div>

        <div className="rounded-xl bg-slate-800 p-4">
          👟 Sneakers remain the top predicted category.
        </div>

      </div>

    </div>
  );
}