const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export function getToken() {
  return localStorage.getItem("campus_token");
}

export function setToken(token) {
  localStorage.setItem("campus_token", token);
}

export function clearToken() {
  localStorage.removeItem("campus_token");
}

export async function api(path, options = {}) {
  const token = getToken();
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || "Request failed");
  }

  if (response.headers.get("content-type")?.includes("text/csv")) {
    return response.text();
  }

  return response.json();
}

export { API_URL };
