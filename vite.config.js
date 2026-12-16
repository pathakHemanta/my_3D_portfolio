import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, process.cwd(), "VITE_SITE_URL");
  return {
    plugins: [
      react(),
      {
        name: "social-preview-url",
        transformIndexHtml(html) {
          if (!VITE_SITE_URL) return html;
          const image = new URL("/portfolio-preview.png", VITE_SITE_URL);
          return html.replace('content="/portfolio-preview.png"', `content="${image.href}"`);
        },
      },
    ],
  };
});
