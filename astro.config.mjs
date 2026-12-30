// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon"
export default defineConfig({

   server: {
    port: 3000,
    open: true,
  },
  site: "https://inita-foto.github.io",
  integrations: [icon() ],
  vite: {
    plugins: [tailwindcss()],
  },

});