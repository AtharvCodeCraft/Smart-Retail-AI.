import { Camera } from "lucide-react";

export default function CameraCard() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-8 backdrop-blur-xl">

      <Camera
        size={70}
        className="mx-auto text-orange-400"
      />

      <h2 className="mt-6 text-center text-2xl font-bold">
        Upload Face Image
      </h2>

      <button className="mt-8 w-full rounded-xl bg-orange-500 py-3">
        Choose Image
      </button>

    </div>
  );
}