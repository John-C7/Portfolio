import { defineConfig } from "vite";
import preact from "@preact/preset-vite";

// Preact (via preset-vite) aliases `react` / `react-dom` to preact/compat,
// so components are written as plain React but ship ~4x less runtime JS.
// outDir "build" keeps parity with the old Create React App output folder,
// so an existing Vercel project configured for CRA keeps deploying.
export default defineConfig({
  plugins: [preact()],
  build: {
    outDir: "build",
    target: "es2020",
    cssCodeSplit: false,
    assetsInlineLimit: 4096,
  },
});
