import ultraciteFmt from "ultracite/oxfmt";
import core from "ultracite/oxlint/core";
import vue from "ultracite/oxlint/vue";
import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: { ...ultraciteFmt },
  lint: {
    env: core.env,
    extends: [core, vue],
    ignorePatterns: core.ignorePatterns,
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      "vite-plus/vitest-matcher-types": "error",
    },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    options: { typeAware: true, typeCheck: true },
  },
});
