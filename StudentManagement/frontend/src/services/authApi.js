import apiClient from "./apiClient";

export async function loginRequest(email, password) {
  const { data } = await apiClient.post("/auth/login", { email, password });
  return data;
}

export async function registerRequest(name, email, password, role) {
  const { data } = await apiClient.post("/auth/register", { name, email, password, role });
  return data;
}

export async function fetchProfile() {
  const { data } = await apiClient.get("/auth/profile");
  return data;
}

export async function updateProfileRequest(payload) {
  const { data } = await apiClient.put("/auth/profile", payload);
  return data;
}
