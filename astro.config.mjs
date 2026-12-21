import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Solange die Bluehost-Domain noch auf WordPress zeigt, nutzen wir die GitHub-URL.
  // Beim Go-Live 2027 aendern wir site auf 'https://fahrschulemartinarnold.com' und entfernen base.
  site: "https://Sk8terb0i.github.io",
  base: "/fahrnold",
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
