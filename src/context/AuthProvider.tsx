import { useDeferredValue, useMemo, useSyncExternalStore } from "react";
import * as api from "../api";
import { ApiError } from "../api/ApiError";
import { getUser, setUser, subscribeToUser } from "../api/session";
import { AuthContext, type AuthContextValue } from "./AuthContext";

// This only decides what the interface shows. The API must check every request itself.
const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  // Deferred, because the router also shows new pages at low priority. Without it, logging out would
  // flash the 404 page (RequireAuth) just before Home appears.
  const user = useDeferredValue(useSyncExternalStore(subscribeToUser, getUser));

  const auth = useMemo<AuthContextValue>(
    () => ({
      user,
      login: async (credentials) => setUser(await api.login(credentials)),
      logout: async (leave) => {
        try {
          await api.logout();
        } catch (error) {
          // 401: the session had already expired, so there is nothing left to end.
          if (!(error instanceof ApiError && error.status === 401)) throw error;
        }
        await leave();
        setUser(null);
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};
export default AuthProvider;
