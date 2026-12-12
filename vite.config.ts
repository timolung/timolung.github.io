import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Deployed at the root of the user site (timolung.github.io), so
// base is "/" (default). Not under a project subpath.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
