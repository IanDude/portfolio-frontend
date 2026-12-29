import { createContext, useContext } from "react";
import type { Credentials, User } from "../types";

export interface AuthContextValue {
  /** The signed-in owner, or null when signed out. */
  user: User | null;
  /** Rejects when the API refuses the sign-in or cannot be reached. */
  login: (credentials: Credentials) => Promise<void>;
  /** Ends the session, then runs `leave` before the interface forgets the user. */
  logout: (leave: () => void | Promise<void>) => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export const useAuth = () => {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth must be used inside AuthProvider.");
  return auth;
};
