import type { User } from "../types";

// Who is signed in, for the interface only. The real session is the API's HTTP-only cookie, which
// scripts cannot read. Remembered across refreshes, until the tab is closed.
const STORAGE_KEY = "auth-user";

const readUser = (): User | null => {
  try {
    const stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null");
    return typeof stored?.email === "string" ? { email: stored.email } : null;
  } catch {
    return null;
  }
};

let user = readUser();
const listeners = new Set<() => void>();

export const getUser = () => user;

export const setUser = (next: User | null) => {
  user = next;
  try {
    if (next) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    else sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage is blocked: the sign-in still works, but a refresh ends it.
  }
  listeners.forEach((listener) => listener());
};

export const subscribeToUser = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
