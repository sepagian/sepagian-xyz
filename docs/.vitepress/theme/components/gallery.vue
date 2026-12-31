<script setup lang="ts">
import { useTemplateRef } from "vue";

import { useStaggerReveal } from "../composables/use-stagger-reveal";
import { useGallery } from "../gallery-images";

const { project } = defineProps<{ project: string }>();

const images = useGallery(project);

const grid = useTemplateRef<HTMLElement>("gallery-grid");
useStaggerReveal(() => grid.value);
</script>

<template>
  <div ref="gallery-grid" class="grid min-w-0 grid-cols-2 gap-2 py-4">
    <img
      v-for="image in images"
      :key="image.src"
      :src="image.src"
      :srcset="image.srcset"
      :sizes="image.sizes"
      :width="image.width"
      :height="image.height"
      :alt="image.alt"
      :style="{ aspectRatio: `${image.width} / ${image.height}` }"
      :class="image.full ? 'col-span-2' : undefined"
      class="block h-auto w-full rounded-lg"
      loading="lazy"
      decoding="async"
    />
  </div>
</template>
