import DashboardLayout from "../components/layout/DashboardLayout";
import FaceUploadCard from "../components/FaceUploadCard";
import { registerFace } from "../services/faceService";

export default function FaceRegister() {

  const handleRegister = async (formData) => {
    try {
      const data = await registerFace(formData);
      alert(data.message);
    } catch (error) {
      alert(error.response?.data?.detail || "Registration failed");
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">

        <h1 className="text-4xl font-bold text-white mb-2">
          Register Face
        </h1>

        <p className="text-slate-400 mb-8">
          Upload a person's image to register it for future recognition.
        </p>

        <FaceUploadCard
          buttonText="Register Face"
          onSubmit={handleRegister}
        />

      </div>
    </DashboardLayout>
  );
}