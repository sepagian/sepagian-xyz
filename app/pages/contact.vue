<script setup lang="ts">
const { data: contact } = await useAsyncData("contact", () =>
  queryCollection("content").path("/contact").first()
);

useSeoMeta({
  title: "Contact",
  description: contact.value?.description,
});
</script>
<template>
  <PageShell>
    <PageHeaderCard title="Contact" />

    <ContentRenderer v-if="contact" :value="contact" />
  </PageShell>
</template>
