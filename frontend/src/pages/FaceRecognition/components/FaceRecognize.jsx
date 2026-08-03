import DashboardLayout from "../components/layout/DashboardLayout";
import FaceUploadCard from "../components/FaceUploadCard";
import { recognizeFace } from "../services/faceService";

export default function FaceRecognize() {

  const handleRecognize = async (formData) => {
    try {
      const data = await recognizeFace(formData);

      alert(
        `Person: ${data.person_name}\nConfidence: ${data.confidence}`
      );

    } catch (error) {
      alert(error.response?.data?.detail || "Recognition failed");
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">

        <h1 className="text-4xl font-bold text-white mb-2">
          Recognize Face
        </h1>

        <p className="text-slate-400 mb-8">
          Upload an image to recognize a registered person.
        </p>

        <FaceUploadCard
          buttonText="Recognize Face"
          onSubmit={handleRecognize}
        />

      </div>
    </DashboardLayout>
  );
}