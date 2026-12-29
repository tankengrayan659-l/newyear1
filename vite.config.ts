import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { createWishApiHandler } from "./server/wishes.mjs";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "grandwish-api",
      configureServer(server) {
        server.middlewares.use(createWishApiHandler());
      },
      configurePreviewServer(server) {
        server.middlewares.use(createWishApiHandler());
      },
    },
  ],
});
