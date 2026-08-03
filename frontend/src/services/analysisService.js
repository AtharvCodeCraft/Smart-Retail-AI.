import api from "./api";

export async function getHistory() {
  const response = await api.get("/analysis/history");
  return response.data;
}

export async function deleteHistory(id) {
  const response = await api.delete(`/analysis/${id}`);
  return response.data;
}