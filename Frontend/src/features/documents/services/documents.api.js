import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true,
});

export async function getDocuments() {
  const response = await api.get("/api/documents");
  return response.data.documents;
}

export async function uploadDocument({ title, description, file }) {
  const formData = new FormData();
  formData.append("title", title);
  formData.append("description", description);
  formData.append("file", file);

  const response = await api.post("/api/documents", formData);
  return response.data.document;
}

export async function downloadDocument(id, fileName) {
  const response = await api.get(`/api/documents/${id}/file`, {
    responseType: "blob",
  });
  const url = URL.createObjectURL(response.data);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
