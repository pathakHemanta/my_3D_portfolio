import { build } from "vite";

// These test-only builds never overwrite the deployment output or use real credentials.
export default async function buildFixtures() {
  for (const mode of ["offline", "configured"]) {
    const value = JSON.stringify(mode === "configured" ? "fixture" : "");
    await build({
      logLevel: "error",
      define: {
        "import.meta.env.VITE_APP_EMAILJS_SERVICE_ID": value,
        "import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID": value,
        "import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY": value,
      },
      build: { outDir: `node_modules/.cache/portfolio-tests/${mode}` },
    });
  }
}
