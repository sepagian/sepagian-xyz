import { hareui } from "@hareui/vue/vite";
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  modules: ["@nuxt/devtools", "@nuxt/content", "@nuxt/fonts", "@nuxtjs/seo"],
  compatibilityDate: "2025-07-15",

  site: {
    url: "https://sepagian.xyz",
    name: "sepagian",
    description: "Full Stack Engineer in Samarinda",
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
