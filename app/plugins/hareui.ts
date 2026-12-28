import { createHareUI } from "@hareui/vue";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(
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
});
