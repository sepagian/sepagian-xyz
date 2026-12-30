<script setup lang="ts">
import { Icon } from "@iconify/vue";

const { data: contact } = await useAsyncData("contact", () =>
  queryCollection("content").path("/contact").first()
);

useSeoMeta(contact.value?.seo || {});

const copied = ref(false);
let copiedTimeout: ReturnType<typeof setTimeout> | undefined;

const copyEmail = async () => {
  if (!contact.value?.email) {
    return;
  }
  await navigator.clipboard.writeText(contact.value.email);
  copied.value = true;
  clearTimeout(copiedTimeout);
  copiedTimeout = setTimeout(() => {
    copied.value = false;
  }, 2000);
};

onBeforeUnmount(() => clearTimeout(copiedTimeout));

const isExternal = (href: string) => /^https?:\/\//iu.test(href);
</script>

<template>
  <PageShell>
    <PageHeaderCard :title="contact?.title ?? 'Contact'" />

    <ContentRenderer v-if="contact" :value="contact" class="contents" />

    <div v-if="contact?.email" class="flex flex-wrap items-center gap-2">
      <HButton size="lg" variant="primary" :to="`mailto:${contact.email}`">
        <Icon icon="gravity-ui:paper-plane" />
        <span>Send an email</span>
      </HButton>
      <HButton size="lg" variant="ghost" @click="copyEmail">
        <span aria-live="polite">{{ copied ? "Copied!" : "Copy email" }}</span>
      </HButton>
    </div>

    <HItemCardGroup
      v-if="contact?.channels?.length"
      layout="list"
      variant="transparent"
      aria-label="Contact channels"
      class="w-full min-w-0"
    >
      <HItemCard
        v-for="channel in contact.channels"
        :key="channel.label"
        :to="channel.href"
        :external="isExternal(channel.href)"
        :target="isExternal(channel.href) ? '_blank' : undefined"
        :title="channel.label"
        :description="channel.value"
      >
        <template v-if="channel.icon" #icon>
          <Icon :icon="channel.icon" />
        </template>
      </HItemCard>
    </HItemCardGroup>
  </PageShell>
</template>
