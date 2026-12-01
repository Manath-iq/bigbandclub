import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync, readdirSync } from "node:fs";

const directory = "public/images/editorial";
const images = existsSync(directory)
  ? readdirSync(directory).filter((name) => name.endsWith(".webp"))
  : [];

export default defineConfig({
  base: "/bigbandclub/",
  plugins: [react()],
  define: { __EDITORIAL_IMAGES__: JSON.stringify(images) },
  build: { target: "es2022" },
});
