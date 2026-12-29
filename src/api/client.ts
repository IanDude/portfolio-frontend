import { ApiError } from "./ApiError";
import { setUser } from "./session";

const baseUrl = String(import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

interface RequestOptions {
  body?: unknown;
  signal?: AbortSignal;
}

export const request = async <T>(method: "GET" | "POST", path: string, { body, signal }: RequestOptions = {}) => {
  // DEV follows NODE_ENV. Live builds set it to "production", which drops this block and the mock data.
  if (import.meta.env.DEV) {
    const { mockRequest } = await import("../mocks/handlers");
    return mockRequest(method, path, body) as T;
  }

  const response = await fetch(baseUrl + path, {
    method,
    signal,
    credentials: "include",
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  // The session has expired. For sign-in and log out a 401 means something else, handled where they are used.
  if (response.status === 401 && !path.startsWith("/auth/")) setUser(null);
  if (!response.ok) throw new ApiError(response.status, `${method} ${path} failed with status ${response.status}`);
  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
};
