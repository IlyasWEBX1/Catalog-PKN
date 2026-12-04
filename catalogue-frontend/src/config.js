const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
const localApiUrl = "http://127.0.0.1:8000";

// Set REACT_APP_API_BASE_URL in Vercel (and optionally in .env.local).
export const API_BASE_URL = (
  process.env.REACT_APP_API_BASE_URL || (isLocal ? localApiUrl : "")
).replace(/\/$/, "");

export function asList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  return [];
}

export function mediaUrl(path) {
  if (!path) return "";
  if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) return path;
  return `${API_BASE_URL}/${path.replace(/^\//, "")}`;
}
