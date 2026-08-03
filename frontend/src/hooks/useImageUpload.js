import { useState } from "react";

export default function useImageUpload() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  function handleImage(file) {
  console.log("Selected file:", file);

  if (!file) return;

  setImage(file);
  setPreview(URL.createObjectURL(file));
}

  return {
    image,
    preview,
    handleImage,
  };
}