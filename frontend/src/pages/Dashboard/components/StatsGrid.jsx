import { useEffect, useState } from "react";
import {
  Brain,
  Activity,
  Package,
  TrendingUp,
} from "lucide-react";

import StatsCard from "./StatsCard";
import { getDashboardAnalytics } from "../../../services/analyticsService";

export default function StatsGrid() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getDashboardAnalytics();
        setStats(data);
      } catch (err) {
        console.log(err);
      }
    }

    load();
  }, []);

  if (!stats) return null;

  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <StatsCard
        title="Predictions"
        value={stats.total_predictions}
        icon={Brain}
        color="bg-orange-500/20 text-orange-400"
      />

      <StatsCard
        title="Accuracy"
        value={`${stats.average_confidence}%`}
        icon={Activity}
        color="bg-green-500/20 text-green-400"
      />

      <StatsCard
        title="Categories"
        value={stats.products}
        icon={Package}
        color="bg-blue-500/20 text-blue-400"
      />

      <StatsCard
        title="Growth"
        value="+0%"
        icon={TrendingUp}
        color="bg-purple-500/20 text-purple-400"
      />

    </div>
  );
}