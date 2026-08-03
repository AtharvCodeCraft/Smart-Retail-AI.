import api from "./api";

export async function predictProduct(file) {
  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post(
    "/products/predict",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
}