import { hareui } from "@hareui/vue/vite";
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  modules: ["@nuxt/devtools", "@nuxt/content", "@nuxt/fonts", "@nuxtjs/seo"],
  compatibilityDate: "2025-07-15",

  site: {
    url: "https://sepagian.xyz",
    name: "sepagian",
    description:
      "An occasional builder with an interest in software, design, and everyday life. His work is driven by curiosity, a love for exploring ideas, and a belief that the little details can make a difference.",
  },

  ogImage: {
    bundleFonts: true,
  },

  css: ["~/styles/css/main.css"],

  devtools: { enabled: true },

  vite: {
    fmt: {},
    plugins: [
      tailwindcss(),
      hareui({
        prefix: "H",
      }),
    ],
    lint: {
      rules: {
        "vite-plus/prefer-vite-plus-imports": "error",
        "vite-plus/vitest-matcher-types": "error",
      },
      jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
      options: { typeAware: true, typeCheck: true },
    },
  },
});
