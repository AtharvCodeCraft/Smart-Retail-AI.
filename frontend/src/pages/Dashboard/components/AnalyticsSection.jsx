import WeeklyChart from "./WeeklyChart";
import CategoryChart from "./CategoryChart";

export default function AnalyticsSection() {
  return (
    <section className="mt-12">
      <h2 className="mb-6 text-3xl font-bold text-white">
        Analytics Overview
      </h2>

      <div className="grid gap-6 lg:grid-cols-2">
        <WeeklyChart />
        <CategoryChart />
      </div>
    </section>
  );
}