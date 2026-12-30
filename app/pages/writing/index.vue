<script setup lang="ts">
const { data: writing } = await useAsyncData("writing", () =>
  queryCollection("content").path("/writing").first()
);

const { data: posts } = await useAsyncData("writing-posts", () =>
  queryCollection("content")
    .where("path", "LIKE", "/writing/%")
    .order("date", "DESC")
    .all()
);

useSeoMeta(writing.value?.seo || {});
</script>

<template>
  <PageShell>
    <PageHeaderCard :title="writing?.title ?? 'Writing'" />

    <ContentRenderer v-if="writing" :value="writing" class="contents" />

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
