<template>
  <component
    :is="ImageComponent"
    v-bind="$attrs"
    :src="refinedSrc"
    :alt="alt"
  />
</template>

<script setup lang="ts">
import { withTrailingSlash, withLeadingSlash, joinURL } from "ufo";
import { computed } from "vue";

import ImageComponent from "#build/mdc-image-component.mjs";
import { useRuntimeConfig } from "#imports";

const { src = "", alt = "" } = defineProps<{
  src?: string;
  alt?: string;
}>();

const refinedSrc = computed(() => {
  if (src?.startsWith("/") && !src.startsWith("//")) {
    const _base = withLeadingSlash(
      withTrailingSlash(useRuntimeConfig().app.baseURL)
    );
    if (_base !== "/" && !src.startsWith(_base)) {
      return joinURL(_base, src);
    }
  }
  return src;
});
</script>
