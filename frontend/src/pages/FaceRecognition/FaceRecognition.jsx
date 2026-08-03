import DashboardLayout from "../components/layout/DashboardLayout";
import FaceUploadCard from "../components/FaceUploadCard";
import { recognizeFace } from "../services/faceService";

export default function FaceRecognition() {
  const handleRecognize = async (formData) => {
    try {
      const data = await recognizeFace(formData);
      alert(JSON.stringify(data));
    } catch (error) {
      alert(error.response?.data?.detail || "Recognition failed");
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="mb-8 text-4xl font-bold text-white">
          Face Recognition
        </h1>

        <FaceUploadCard
          buttonText="Recognize Face"
          onSubmit={handleRecognize}
        />
      </div>
    </DashboardLayout>
  );
}