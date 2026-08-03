import { UploadCloud } from "lucide-react";

export default function UploadSection() {
  return (
    <div className="rounded-3xl border-2 border-dashed border-orange-500/30 bg-white/5 p-12 text-center backdrop-blur-xl">

      <UploadCloud
        size={70}
        className="mx-auto text-orange-400"
      />

      <h2 className="mt-6 text-3xl font-bold text-white">
        Upload Product Image
      </h2>

      <p className="mt-3 text-slate-400">
        Drag & Drop or Browse Files
      </p>

      <button className="mt-8 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-3 font-semibold text-white">
        Browse Files
      </button>

    </div>
  );
}