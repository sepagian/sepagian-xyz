<script setup lang="ts">
const { title, image, to } = defineProps<{
  title: string;
  image: string;
  to: string;
}>();
</script>

<template>
  <NuxtLink :to="to" class="group block">
    <HCard variant="transparent" class="gap-2 rounded-lg p-0">
      <template #leading>
        <div
          class="media bg-surface-secondary aspect-square overflow-hidden rounded"
        >
          <img
            :src="image"
            :alt="title"
            loading="lazy"
            decoding="async"
            class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-103 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
      </template>
      <template #title>
        <span
          class="text-muted group-hover:text-foreground text-sm font-normal transition-colors duration-300 ease-out motion-reduce:transition-none"
          >{{ title }}</span
        >
      </template>
    </HCard>
  </NuxtLink>
</template>
