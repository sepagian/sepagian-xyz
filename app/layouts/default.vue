<script setup lang="ts">
import { onEnter, onLeave } from "~/composables/use-page-transition";

const pageTransition = {
  mode: "out-in",
  css: false,
  onEnter,
  onLeave,
};
</script>

<template>
  <HMain>
    <NuxtPage :transition="pageTransition" />
  </HMain>
</template>
