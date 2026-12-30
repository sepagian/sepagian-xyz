<script setup lang="ts">
const { data: about } = await useAsyncData("about", () =>
  queryCollection("content").path("/about").first()
);

useSeoMeta(about.value?.seo || {});
</script>

<template>
  <PageShell>
    <PageHeaderCard title="About" />

    <ContentRenderer v-if="about" :value="about" class="contents" />
  </PageShell>
</template>
