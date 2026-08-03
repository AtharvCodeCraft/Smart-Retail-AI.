import { UploadCloud } from "lucide-react";
import { useRef } from "react";
import { useProduct } from "../../../context/ProductContext";

export default function UploadBox() {
  const fileInput = useRef();

  const { handleImage } = useProduct();

  return (
    <div className="rounded-3xl border border-white/5 bg-slate-900 p-6">

      <h2 className="mb-6 text-2xl font-bold text-white">
        Upload Product
      </h2>

      <div
        onClick={() => fileInput.current.click()}
        className="flex h-72 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-orange-500/40 hover:border-orange-500"
      >

        <UploadCloud
          size={60}
          className="text-orange-500"
        />

        <h3 className="mt-6 text-xl font-bold text-white">
          Drag & Drop Image
        </h3>

        <p className="mt-2 text-slate-400">
          PNG, JPG or JPEG
        </p>

        <button
          type="button"
          className="mt-8 rounded-xl bg-orange-500 px-8 py-3"
        >
          Choose Image
        </button>

        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => handleImage(e.target.files[0])}
        />

      </div>

    </div>
  );
}