import { hareui } from "@hareui/vue/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vitepress";

export default defineConfig({
  title: "sepagian",
  description:
    "An occasional builder with an interest in software, design, and everyday life. His work is driven by curiosity, a love for exploring ideas, and a belief that the little details can make a difference.",
  cleanUrls: true,
  appearance: false,
  rewrites: (id) =>
    id.startsWith("projects/") ? id.replace(/^projects\//u, "project/") : id,
  head: [
    ["link", { rel: "icon", href: "/favicon.ico" }],
    ["script", {}, "document.documentElement.classList.add('is-booting');"],
  ],
  vite: {
    plugins: [tailwindcss(), hareui({ prefix: "H" })],
  },
});
