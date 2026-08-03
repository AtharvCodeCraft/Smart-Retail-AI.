import DashboardLayout from "../../layouts/DashboardLayout";

import KPICards from "./components/KPICards";
import WeeklyChart from "./components/WeeklyChart";
import MonthlyChart from "./components/MonthlyChart";
import CategoryChart from "./components/CategoryChart";
import TopProducts from "./components/TopProducts";
import Insights from "./components/Insights";

export default function Analytics() {
  return (
    <DashboardLayout>

      <h1 className="mb-8 text-4xl font-bold text-white">
        Analytics Dashboard
      </h1>

      <KPICards />

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <WeeklyChart />
        <MonthlyChart />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <CategoryChart />
        <TopProducts />
      </div>

      <div className="mt-8">
        <Insights />
      </div>

    </DashboardLayout>
  );
}