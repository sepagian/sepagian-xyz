import ultraciteFmt from "ultracite/oxfmt";
import ultraciteCore from "ultracite/oxlint/core";
import ultraciteVue from "ultracite/oxlint/vue";
import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: { ...ultraciteFmt },
  lint: {
    env: ultraciteCore.env,
    extends: [ultraciteCore, ultraciteVue],
    ignorePatterns: ultraciteCore.ignorePatterns,
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      "vite-plus/vitest-matcher-types": "error",
    },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    options: { typeAware: true, typeCheck: true },
  },
});
