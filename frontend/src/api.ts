const API_BASE =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000"; 


async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    credentials: "include",
    ...options,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "API Error");
  }
  return res.json();
}

export const AuthAPI = {
  login: (email: string, password: string) =>
    apiFetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  signup: (name: string, email: string, password: string, address: string) =>
    apiFetch("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password, address }),
    }),

  logout: () => apiFetch("/api/auth/logout", { method: "POST" }),

  me: () => apiFetch("/api/auth/me"),
  updatePassword: (newPassword: string) =>
    apiFetch("/api/auth/update-password", {
      method: "PUT",
      body: JSON.stringify({ newPassword }),
    }),
};

export const StoreAPI = {
  list: () => apiFetch("/api/stores"),
  rate: (storeId: number, rating: number) =>
    apiFetch(`/api/stores/${storeId}/rate`, {
      method: "POST",
      body: JSON.stringify({ rating }),
    }),
};

export const AdminAPI = {
  users: () => apiFetch("/api/admin/users"),
  stores: () => apiFetch("/api/admin/stores"),
};
