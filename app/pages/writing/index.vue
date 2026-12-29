<script setup lang="ts">
const { data: posts } = await useAsyncData("writing", () =>
  queryCollection("content")
    .where("path", "LIKE", "/writing/%")
    .order("date", "DESC")
    .all()
);

useSeoMeta({
  title: "Writing",
  description:
    "A collection of thoughts, observations, and ideas I've found worth putting into words.",
});
</script>

<template>
  <PageShell>
    <PageHeaderCard
      title="Writing"
      description="A collection of thoughts, observations, and ideas I've found worth putting into words."
    />

    <HItemCardGroup
      v-if="posts?.length"
      layout="list"
      variant="transparent"
      aria-label="Writing"
      class="w-full min-w-0"
    >
      <HItemCard
        v-for="post in posts"
        :key="post.id"
        :to="`/writing/${post.stem.split('/').pop()}`"
        :title="post.title"
        :description="post.description"
      />
    </HItemCardGroup>
  </PageShell>
</template>
