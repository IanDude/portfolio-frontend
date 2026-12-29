import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { staticPages } from "./vite-plugin-static-pages.ts";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // See .env.example.
  const { SITE_URL, VITE_API_URL } = loadEnv(mode, process.cwd(), ["SITE_URL", "VITE_API_URL"]);
  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: "serve",
    },
    plugins: [react(), tailwindcss(), staticPages({ siteUrl: SITE_URL, apiUrl: VITE_API_URL })],
    server: {
      host: "0.0.0.0",
      port: 5173,
    },
  };
});
