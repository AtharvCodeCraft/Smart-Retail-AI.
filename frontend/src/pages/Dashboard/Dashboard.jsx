import DashboardLayout from "../../components/layout/DashboardLayout";

import WelcomeBanner from "./components/WelcomeBanner";
import StatsGrid from "./components/StatsGrid";
import QuickActions from "./components/QuickActions";
import UploadWorkspace from "./components/UploadWorkspace";
import AnalyticsSection from "./components/AnalyticsSection";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <WelcomeBanner />

      <StatsGrid />

      <QuickActions />

      <UploadWorkspace />

      <AnalyticsSection />
    </DashboardLayout>
  );
}