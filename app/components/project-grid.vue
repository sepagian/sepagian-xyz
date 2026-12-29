<script setup lang="ts">
const { data: projects } = await useAsyncData(() =>
  queryCollection("content")
    .where("path", "LIKE", "/projects/%")
    .order("sort", "ASC")
    .all()
);

const grid = useTemplateRef<{ $el?: HTMLElement }>("projects-grid");
useProjectGridReveal(() => grid.value?.$el);
</script>

<template>
  <HItemCardGroup
    v-if="projects?.length"
    ref="projects-grid"
    layout="grid"
    :columns="2"
    variant="transparent"
    aria-label="Projects"
    class="w-fit justify-center gap-x-2 gap-y-6 sm:grid-cols-3"
  >
    <template #header>
      <HTypography type="h5" as="h2">Selected Projects</HTypography>
      <p class="h-item-card-group__description">
        A few selected projects I've worked on over time
      </p>
    </template>
    <NuxtLink
      v-for="project in projects"
      :key="project.id"
      :to="`/project/${project.stem.split('/').pop()}`"
      class="group block"
    >
      <HCard variant="transparent" class="gap-2 rounded-lg p-0">
        <template #leading>
          <div
            class="media bg-surface-secondary aspect-square overflow-hidden rounded"
          >
            <img
              :src="project.image"
              :alt="project.title"
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-103 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        </template>
        <template #title>
          <span
            class="text-muted group-hover:text-foreground text-sm font-normal transition-colors duration-300 ease-out motion-reduce:transition-none"
            >{{ project.title }}</span
          >
        </template>
      </HCard>
    </NuxtLink>
  </HItemCardGroup>
</template>
