import { useRouteLoaderData } from "react-router";
import type { loadMessages } from "../../loaders";

/** The inbox, loaded once for the whole admin area (route "admin" in main.tsx). */
export const useMessages = () => useRouteLoaderData<typeof loadMessages>("admin") ?? [];
