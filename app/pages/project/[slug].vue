<script setup lang="ts">
import { Icon } from "@iconify/vue";

const slug = String(useRoute().params.slug);

const { data: project } = await useAsyncData(`project-${slug}`, () =>
  queryCollection("content").path(`/projects/${slug}`).first()
);

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Project not found",
    fatal: true,
  });
}

const { description } = project.value;

useSeoMeta({
  title: project.value.title,
  description,
});
</script>

<template>
  <PageShell>
    <PageHeaderCard
      v-if="project"
      :title="project.title"
      :description="description"
    />

    <img
      v-if="project"
      :src="project.image"
      :alt="project.title"
      loading="eager"
      decoding="async"
      class="aspect-video w-full rounded-lg object-cover"
    />

    <ContentRenderer v-if="project" :value="project" />

    <HButton size="sm" variant="ghost" to="/">
      <Icon icon="gravity-ui:arrow-left" />
      <span>Back</span>
    </HButton>
  </PageShell>
</template>
