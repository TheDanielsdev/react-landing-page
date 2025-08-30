import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      "5173-thedanielsd-reactlandin-joeglxgb16a.ws-eu121.gitpod.io" 
    ],
    host: true,   
    port: 5173,   
  },
});
