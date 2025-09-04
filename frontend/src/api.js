const API_BASE = "http://localhost:4000";;

export async function fetchReports(payload) {
  const res = await fetch(`${API_BASE}/api/report/get`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to fetch reports");
  return res.json();
}

export async function loginUser(email, password) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    credentials: "include",
  });
  if (!res.ok) throw new Error("Login failed");
  return res.json();
}

export async function signupUser(email, password, username) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password , username}),
    credentials: "include",
  });
  if (!res.ok) throw new Error("Signup failed");
  return res.json();
}

export async function fetchCSVReport(payload) {
  const response = await fetch(`${API_BASE}/api/report/csv`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error("Failed to fetch CSV report");
  return response.json();
}