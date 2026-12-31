<script setup lang="ts">
defineProps<{
  title: string;
  description?: string;
  username?: string;
  avatar?: boolean;
  avatarSrc?: string;
}>();
</script>

<template>
  <HCard
    variant="transparent"
    :class="avatar ? 'flex-row items-center gap-3 p-0' : 'p-0'"
  >
    <template v-if="avatar" #leading>
      <HAvatar :src="avatarSrc" :alt="title" />
    </template>

    <template #header>
      <HTypography type="h4" as="h1">
        <HTooltip
          v-if="username"
          :text="username"
          :delay="0"
          arrow
          side="right"
        >
          <span
            class="focus-visible:status-focused inline-block cursor-default outline-none"
            tabindex="0"
          >
            {{ title }}
          </span>
        </HTooltip>
        <template v-else>{{ title }}</template>
      </HTypography>

      <p v-if="description" class="h-card__description">{{ description }}</p>
    </template>
  </HCard>
</template>
