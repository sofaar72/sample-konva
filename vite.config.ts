import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 5175, // 👈 your fixed port
    strictPort: true, // 👈 if true, Vite will fail if the port is already taken
  },
  plugins: [react(), tailwindcss()],
});
