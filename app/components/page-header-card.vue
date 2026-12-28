<script setup lang="ts">
defineProps<{
  title: string;
  description?: string;
  username?: string;
  avatar?: boolean;
}>();
</script>

<template>
  <HCard
    :title="username ? undefined : title"
    :description="description"
    variant="transparent"
    :class="avatar ? 'flex-row items-center gap-3 p-0' : 'p-0'"
  >
    <template v-if="avatar" #leading>
      <HAvatar />
    </template>
    <template v-if="username" #title>
      <HTooltip :text="username" :delay="0" arrow side="right">
        <span
          class="focus-visible:status-focused inline-block cursor-default outline-none"
          tabindex="0"
        >
          {{ title }}
        </span>
      </HTooltip>
    </template>
  </HCard>
</template>
