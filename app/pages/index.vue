<script setup lang="ts">
import { Icon } from "@iconify/vue";

const { data: home } = await useAsyncData(() =>
  queryCollection("content").path("/").first()
);

useSeoMeta({
  title: home.value?.title,
  description: home.value?.description,
});
</script>
<template>
  <PageShell>
    <PageHeaderCard
      title="Rizky Dana"
      description="Occasional Builder"
      username="@sepagian"
      avatar
    />
    <ContentRenderer v-if="home" :value="home" class="text-balance" />

    <HButton size="lg" variant="primary" to="/contact">
      <Icon icon="gravity-ui:paper-plane" />
      <span>Say hi!</span>
    </HButton>

    <ProjectGrid />
  </PageShell>
</template>
