<script setup lang="ts">
import { useInitialReveal } from "~/composables/use-initial-reveal";

const siteName = "sepagian";
const siteDescription =
  "An occasional builder with an interest in software, design, and everyday life. His work is driven by curiosity, a love for exploring ideas, and a belief that the little details can make a difference.";

const booting = useInitialReveal();

useSeoMeta({
  title: siteName,
  description: siteDescription,
});

useHead({
  titleTemplate: (title) =>
    title && title !== siteName ? `${title} · ${siteName}` : siteName,
  htmlAttrs: {
    class: computed(() => (booting.value ? "is-booting" : undefined)),
  },
  noscript: [
    {
      innerHTML:
        "<style>html.is-booting #__nuxt{opacity:1;pointer-events:auto}</style>",
    },
  ],
});

defineOgImage("Default");
</script>

<template>
  <HApp>
    <NuxtRouteAnnouncer />
    <NuxtLayout />
    <Navbar />
  </HApp>
</template>
