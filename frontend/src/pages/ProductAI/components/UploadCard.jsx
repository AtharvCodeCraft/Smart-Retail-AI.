import { UploadCloud } from "lucide-react";
import { useRef } from "react";
import { useProduct } from "../../../context/ProductContext";

export default function UploadCard() {
  const inputRef = useRef();

  const { handleImage } = useProduct();

  return (
    <div className="rounded-3xl border border-white/5 bg-slate-900 p-6">

      <h2 className="mb-6 text-xl font-bold">
        Upload Image
      </h2>

      <div
        onClick={() => inputRef.current.click()}
        className="flex h-72 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-orange-500/40 hover:border-orange-500"
      >

        <UploadCloud
          size={60}
          className="text-orange-500"
        />

        <p className="mt-5">
          Click to Upload
        </p>

      </div>

      <input
        ref={inputRef}
        hidden
        type="file"
        accept="image/*"
        onChange={(e) => handleImage(e.target.files[0])}
      />

    </div>
  );
}