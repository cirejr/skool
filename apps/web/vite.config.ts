import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { tanstackRouter } from "@tanstack/router-plugin/vite"
import { defineConfig, loadEnv } from "vite"

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "")
  return {
    plugins: [
      tailwindcss(),
      tanstackRouter({
        target: "react",
        autoCodeSplitting: true,
      }),
      react(),
    ],
    resolve: {
      alias: {
        "@": resolve(import.meta.dirname, "./src"),
      },
    },
    server: {
      proxy: {
        "/api": {
          // Dev-only proxy target, deliberately NOT VITE_API_URL: that var
          // holds the production API URL (see .env.production) and must not
          // leak into local dev. API_PROXY_URL overrides the local default.
          target: env.API_PROXY_URL || "http://localhost:8000",
          changeOrigin: true,
        },
      },
    },
  }
})
