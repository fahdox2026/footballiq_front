const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// ─────────────────────────────────────
// HELPERS
// ─────────────────────────────────────

function getToken() {
  if (typeof localStorage === "undefined") return null;
  return localStorage.getItem("auth_token");
}

async function apiFetch(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    ...options.headers,
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Request failed" }));
    throw new Error(error.message || `Error ${response.status}`);
  }

  return response.json();
}

// ─────────────────────────────────────
// AUTH
// ─────────────────────────────────────

export async function loginUser(email, password) {
  return apiFetch("/api/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function getUser() {
  return apiFetch("/api/user");
}

export async function logoutUser() {
  return apiFetch("/api/logout", { method: "POST" });
}

// ─────────────────────────────────────
// DASHBOARD
// ─────────────────────────────────────

export async function getDashboardStats() {
  return apiFetch("/api/dashboard/stats");
}

export async function getPossessionTrend(range = "last5") {
  return apiFetch(`/api/dashboard/possession?range=${range}`);
}

export async function getPassAccuracy() {
  return apiFetch("/api/dashboard/pass-accuracy");
}

// ─────────────────────────────────────
// MATCHES
// ─────────────────────────────────────

export async function getRecentMatches() {
  return apiFetch("/api/matches/recent");
}

export async function getMatches(page = 1, search = "") {
  const params = new URLSearchParams({ page });
  if (search) params.append("search", search);
  return apiFetch(`/api/matches?${params.toString()}`);
}

export async function getMatchDetail(id) {
  return apiFetch(`/api/matches/${id}`);
}

export async function deleteMatch(id) {
  return apiFetch(`/api/matches/${id}`, { method: "DELETE" });
}