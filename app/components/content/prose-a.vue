<script setup lang="ts">
import { computed } from "vue";

const {
  href = "",
  target = "",
  rel = "",
} = defineProps<{
  href?: string;
  target?: string;
  rel?: string;
}>();

const isExternal = computed(() => /^(?:https?:)?\/\//iu.test(href));

const isInternal = computed(
  () => !isExternal.value && !/^[a-z][a-z\d+.-]*:/iu.test(href)
);

const resolvedTarget = computed(() => {
  if (target) {
    return target;
  }
  return isExternal.value ? "_blank" : undefined;
});

const resolvedRel = computed(() => {
  if (rel) {
    return rel;
  }
  return isExternal.value ? "noopener noreferrer" : undefined;
});
</script>

<template>
  <NuxtLink
    v-if="isInternal"
    :to="href"
    :target="resolvedTarget"
    :rel="resolvedRel"
    class="decoration-border underline-offset-4 transition-colors duration-300 hover:decoration-current"
  >
    <slot />
  </NuxtLink>
  <a
    v-else
    :href="href"
    :target="resolvedTarget"
    :rel="resolvedRel"
    class="decoration-border underline-offset-4 transition-colors duration-300 hover:decoration-current"
  >
    <slot />
  </a>
</template>
