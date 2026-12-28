<script setup lang="ts">
import { Icon } from "@iconify/vue";

const slug = String(useRoute().params.slug);

const { data: post } = await useAsyncData(`writing-${slug}`, () =>
  queryCollection("writing").where("stem", "=", `writing/${slug}`).first()
);

const { data: body } = await useAsyncData(`writing-body-${slug}`, () =>
  queryCollection("content").path(`/writing/${slug}`).first()
);

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Post not found",
    fatal: true,
  });
}

const description = post.value.description ?? body.value?.description;

useSeoMeta({
  title: post.value.title,
  description,
});
</script>

<template>
  <PageShell>
    <PageHeaderCard
      v-if="post"
      :title="post.title"
      :description="description"
    />

    <ContentRenderer v-if="body" :value="body" />

    <HButton size="sm" variant="ghost" to="/writing">
      <Icon icon="gravity-ui:arrow-left" />
      <span>Back</span>
    </HButton>
  </PageShell>
</template>
