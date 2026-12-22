import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { siteConfig } from "./src/lib/siteConfig.ts";

if (process.env.VERCEL_ENV === "production") {
  const missing = Object.entries(siteConfig).filter(([, value]) => !value);
  if (missing.length > 0) {
    throw new Error(`src/lib/siteConfig.ts: manca ${missing.map(([key]) => key).join(", ")}`);
  }
}

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": `${import.meta.dirname}/src` } },
});
