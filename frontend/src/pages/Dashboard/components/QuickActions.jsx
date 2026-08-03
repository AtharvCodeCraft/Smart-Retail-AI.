import {
  Upload,
  Brain,
  BarChart3,
  MessageCircle,
  Camera,
  ScanFace,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import ActionCard from "./ActionCard";

export default function QuickActions() {

  const navigate = useNavigate();

  return (
    <section className="mt-10">

      <h2 className="mb-6 text-3xl font-bold text-white">
        Quick Actions
      </h2>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <ActionCard
          title="Upload Product"
          description="Upload product images for AI analysis."
          icon={Upload}
          color="bg-orange-500/20 text-orange-400"
        />

        <ActionCard
          title="AI Prediction"
          description="Run product classification instantly."
          icon={Brain}
          color="bg-blue-500/20 text-blue-400"
        />

        <ActionCard
          title="Analytics"
          description="View trends and prediction reports."
          icon={BarChart3}
          color="bg-green-500/20 text-green-400"
        />

        <ActionCard
          title="AI Assistant"
          description="Ask questions using the chatbot."
          icon={MessageCircle}
          color="bg-purple-500/20 text-purple-400"
        />

        <ActionCard
          title="Face Registration"
          description="Register a person's face for recognition."
          icon={Camera}
          color="bg-pink-500/20 text-pink-400"
          onClick={() => navigate("/face/register")}
        />

        <ActionCard
          title="Face Recognition"
          description="Recognize registered faces using AI."
          icon={ScanFace}
          color="bg-cyan-500/20 text-cyan-400"
          onClick={() => navigate("/face/recognize")}
        />

      </div>

    </section>
  );
}