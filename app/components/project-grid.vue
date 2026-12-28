<script setup lang="ts">
const { data: projects } = await useAsyncData(() =>
  queryCollection("projects").order("sort", "ASC").all()
);

const grid = useTemplateRef<HTMLElement>("projects-grid");
useProjectGridReveal(grid);
</script>

<template>
  <section
    v-if="projects?.length"
    ref="projects-grid"
    aria-label="Projects"
    class="grid w-fit grid-cols-2 justify-center gap-x-2 gap-y-6 sm:grid-cols-3"
  >
    <ProjectCard
      v-for="project in projects"
      :key="project.id"
      :title="project.title"
      :image="project.image"
      :to="`/project/${project.stem.split('/').pop()}`"
    />
  </section>
</template>
