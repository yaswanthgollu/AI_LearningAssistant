import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
});

export async function uploadMaterialApi(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await apiClient.post("/materials/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data; // { message: "Material uploaded successfully." }
}

export async function listMaterialsApi() {
  const response = await apiClient.get("/materials");
  return response.data.materials;
}

export async function getMaterialByIdApi(id) {
  const response = await apiClient.get(`/materials/${id}`);
  return response.data; // { material: {...} }
}
