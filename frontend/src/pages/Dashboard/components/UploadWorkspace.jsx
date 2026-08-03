import UploadBox from "./UploadBox";
import PredictionPanel from "./PredictionPanel";

export default function UploadWorkspace() {
  return (
    <section className="mt-12">

      <h2 className="mb-6 text-3xl font-bold text-white">
        AI Product Workspace
      </h2>

      <div className="grid gap-6 lg:grid-cols-2">

        <UploadBox />

        <PredictionPanel />

      </div>

    </section>
  );
}