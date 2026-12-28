<script setup lang="ts">
const { data: about } = await useAsyncData("about", () =>
  queryCollection("content").path("/about").first()
);

useSeoMeta({
  title: about.value?.title,
  description: about.value?.description,
});
</script>

<template>
  <PageShell>
    <PageHeaderCard title="About" />

    <ContentRenderer v-if="about" :value="about" />
  </PageShell>
</template>
