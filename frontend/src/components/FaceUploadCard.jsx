import { useState } from "react";

export default function FaceUploadCard({ onSubmit, buttonText }) {
  const [personName, setPersonName] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please select an image.");
      return;
    }

    const formData = new FormData();

    if (buttonText === "Register Face") {
      formData.append("person_name", personName);
    }

    formData.append("image", image);

    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl bg-slate-900 p-8 shadow-xl"
    >
      {buttonText === "Register Face" && (
        <div>
          <label className="mb-2 block text-white">
            Person Name
          </label>

          <input
            type="text"
            value={personName}
            onChange={(e) => setPersonName(e.target.value)}
            placeholder="Enter person's name"
            required
            className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-orange-500"
          />
        </div>
      )}

      <div>
        <label className="mb-2 block text-white">
          Upload Image
        </label>

        <input
          type="file"
          accept="image/*"
          required
          onChange={(e) => setImage(e.target.files[0])}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-xl bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600"
      >
        {buttonText}
      </button>
    </form>
  );
}