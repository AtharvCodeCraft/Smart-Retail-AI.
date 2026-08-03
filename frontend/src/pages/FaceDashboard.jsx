import { useNavigate } from "react-router-dom";
import { Camera, ScanFace } from "lucide-react";

import DashboardLayout from "../components/layout/DashboardLayout";

export default function FaceDashboard() {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="space-y-8">

        <div>
          <h1 className="text-4xl font-bold text-white">
            Face Recognition
          </h1>

          <p className="mt-2 text-slate-400">
            Register and recognize faces using AI.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">

          {/* Register Face */}
          <div
            onClick={() => navigate("/face/register")}
            className="cursor-pointer rounded-3xl border border-white/5 bg-slate-900 p-8 shadow-xl transition hover:border-orange-500 hover:scale-[1.02]"
          >
            <Camera
              size={50}
              className="mb-6 text-orange-500"
            />

            <h2 className="text-2xl font-bold text-white">
              Register Face
            </h2>

            <p className="mt-3 text-slate-400">
              Register a person's face into the AI database.
            </p>
          </div>

          {/* Recognize Face */}
          <div
            onClick={() => navigate("/face/recognize")}
            className="cursor-pointer rounded-3xl border border-white/5 bg-slate-900 p-8 shadow-xl transition hover:border-cyan-500 hover:scale-[1.02]"
          >
            <ScanFace
              size={50}
              className="mb-6 text-cyan-400"
            />

            <h2 className="text-2xl font-bold text-white">
              Recognize Face
            </h2>

            <p className="mt-3 text-slate-400">
              Upload an image and identify a registered face.
            </p>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}