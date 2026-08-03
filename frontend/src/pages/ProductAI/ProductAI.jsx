import DashboardLayout from "../../components/layout/DashboardLayout";

import UploadCard from "./components/UploadCard";
import PreviewCard from "./components/PreviewCard";
import PredictionCard from "./components/PredictionCard";
import AnalyzeButton from "./components/AnalyzeButton";
import PredictionHistory from "./components/PredictionHistory";

export default function ProductAI() {
  return (
    <DashboardLayout>

      <h1 className="mb-8 text-4xl font-bold text-white">
        Product AI
      </h1>

      <div className="grid gap-6 lg:grid-cols-3">

        <UploadCard />

        <PreviewCard />

        <PredictionCard />

      </div>

      <AnalyzeButton />

      <PredictionHistory />

    </DashboardLayout>
  );
}