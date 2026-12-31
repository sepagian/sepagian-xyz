import { hareui } from "@hareui/vue/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitepress";

import { galleryImagesDev } from "./plugins/gallery-images";

export default defineConfig({
  title: "sepagian",
  description:
    "An occasional builder with an interest in software, design, and everyday life. His work is driven by curiosity, a love for exploring ideas, and a belief that the little details can make a difference.",
  cleanUrls: true,
  appearance: false,
  head: [
    ["link", { rel: "icon", href: "/favicon.ico" }],
    ["script", {}, "document.documentElement.classList.add('is-booting');"],
  ],
  vite: {
    plugins: [tailwindcss(), hareui({ prefix: "H" }), galleryImagesDev()],
  },
});
