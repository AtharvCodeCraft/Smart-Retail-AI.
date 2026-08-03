import { useProduct } from "../../../context/ProductContext";

export default function PreviewCard() {
  const { preview } = useProduct();

  return (
    <div className="rounded-3xl border border-white/5 bg-slate-900 p-6">

      <h2 className="mb-6 text-xl font-bold text-white">
        Image Preview
      </h2>

      <div className="flex h-72 items-center justify-center rounded-2xl bg-slate-800">

        {preview ? (
          <img
            src={preview}
            alt="Preview"
            className="h-full w-full rounded-2xl object-cover"
          />
        ) : (
          <span className="text-slate-400">
            No image selected
          </span>
        )}

      </div>

    </div>
  );
}