import { createHareUI } from "@hareui/vue";
import type { Theme } from "vitepress";

import Gallery from "./components/gallery.vue";
import Layout from "./layout.vue";

import "./styles.css";

export default {
  Layout,
  enhanceApp({ app }) {
    app.component("Gallery", Gallery);
    app.use(
      createHareUI({
        ui: {
          actionBar: {
            slots: {
              toolbar: "p-1 px-1 max-sm:p-1 max-sm:px-1",
            },
          },
          container: {
            slots: {
              base: "grid max-w-2xl gap-4 pt-6 pb-24",
            },
          },
          itemCard: {
            slots: {
              description: "truncate",
            },
          },
        },
      })
    );
  },
} satisfies Theme;
