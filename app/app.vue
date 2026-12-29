<script setup lang="ts">
const siteName = "sepagian";
const siteDescription =
  "An occasional builder with an interest in software, design, and everyday life. His work is driven by curiosity, a love for exploring ideas, and a belief that the little details can make a difference.";

useSeoMeta({
  title: siteName,
  description: siteDescription,
});

useHead({
  titleTemplate: (title) =>
    title && title !== siteName ? `${title} · ${siteName}` : siteName,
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
