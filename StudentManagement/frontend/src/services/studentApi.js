import apiClient from "./apiClient";

export async function getStudents(params = {}) {
  const { data } = await apiClient.get("/students", { params });
  return data;
}

export async function getStudent(id) {
  const { data } = await apiClient.get(`/students/${id}`);
  return data;
}

export async function createStudent(payload) {
  const { data } = await apiClient.post("/students", payload);
  return data;
}

export async function updateStudent(id, payload) {
  const { data } = await apiClient.put(`/students/${id}`, payload);
  return data;
}

export async function deleteStudent(id) {
  const { data } = await apiClient.delete(`/students/${id}`);
  return data;
}
