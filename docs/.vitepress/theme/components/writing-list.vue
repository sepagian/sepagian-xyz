<script setup lang="ts">
import { data as posts } from "../writing.data";
</script>

<template>
  <HItemCardGroup
    v-if="posts.length"
    layout="list"
    variant="transparent"
    aria-label="Writing"
    class="w-full min-w-0"
  >
    <HItemCard
      v-for="post in posts"
      :key="post.url"
      :to="post.url"
      :title="post.title"
      :description="post.description"
    />
  </HItemCardGroup>
</template>
