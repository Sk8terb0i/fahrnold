import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://Sk8terb0i.github.io",
  base: "/fahrnold",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
