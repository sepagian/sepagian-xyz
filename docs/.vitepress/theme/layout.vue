<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { useData, useRoute, useRouter } from "vitepress";
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";

import Navbar from "./components/navbar.vue";
import PageHeaderCard from "./components/page-header-card.vue";
import PageShell from "./components/page-shell.vue";
import ProjectGrid from "./components/project-grid.vue";
import WritingList from "./components/writing-list.vue";
import { useInitialReveal } from "./composables/use-initial-reveal";
import { onEnter, onLeave } from "./composables/use-page-transition";

interface Channel {
  label: string;
  value?: string;
  href: string;
  icon?: string;
}

const route = useRoute();
const router = useRouter();
const { frontmatter, page } = useData();

useInitialReveal();

const path = computed(() => route.path.replace(/\/$/u, "") || "/");
const isHome = computed(() => path.value === "/");
const isAbout = computed(() => path.value === "/about");
const isContact = computed(() => path.value === "/contact");
const isWritingIndex = computed(() => path.value === "/writing");
const isWritingPost = computed(() => path.value.startsWith("/writing/"));
const isProjectPost = computed(() => path.value.startsWith("/project/"));
const isNotFound = computed(() => page.value.isNotFound);

const pageTitle = computed(() =>
  typeof frontmatter.value.title === "string"
    ? frontmatter.value.title
    : "sepagian"
);
const pageDescription = computed(() =>
  typeof frontmatter.value.description === "string"
    ? frontmatter.value.description
    : undefined
);

const headerTitle = computed(() => {
  if (isHome.value) {
    return "Rizky Dana";
  }
  if (isNotFound.value) {
    return "Not Found";
  }
  return pageTitle.value;
});

const headerDescription = computed(() => {
  if (isHome.value) {
    return "Occasional Builder";
  }
  if (isAbout.value || isContact.value || isWritingIndex.value) {
    return "";
  }
  return pageDescription.value;
});

const projectImage = computed(() =>
  isProjectPost.value && typeof frontmatter.value.image === "string"
    ? frontmatter.value.image
    : undefined
);

const email = computed(() =>
  typeof frontmatter.value.email === "string"
    ? frontmatter.value.email
    : undefined
);

const channels = computed<Channel[]>(() => {
  const value = frontmatter.value.channels;
  return Array.isArray(value) ? (value as Channel[]) : [];
});

const copied = ref(false);
let copiedTimeout: ReturnType<typeof setTimeout> | undefined;

const copyEmail = async () => {
  if (!email.value) {
    return;
  }
  await navigator.clipboard.writeText(email.value);
  copied.value = true;
  clearTimeout(copiedTimeout);
  copiedTimeout = setTimeout(() => {
    copied.value = false;
  }, 2000);
};

onBeforeUnmount(() => clearTimeout(copiedTimeout));

const isExternal = (href: string) => /^https?:\/\//iu.test(href);

const pageEl = ref<HTMLElement | null>(null);

onMounted(() => {
  router.onBeforeRouteChange = async () => {
    if (pageEl.value) {
      await onLeave(pageEl.value);
    }
  };

  router.onAfterRouteChange = async () => {
    await nextTick();
    if (pageEl.value) {
      await onEnter(pageEl.value);
    }
  };
});

onBeforeUnmount(() => {
  router.onBeforeRouteChange = undefined;
  router.onAfterRouteChange = undefined;
});
</script>

<template>
  <HApp>
    <HMain>
      <div ref="pageEl">
        <PageShell>
          <PageHeaderCard
            :title="headerTitle"
            :description="headerDescription"
            :username="isHome ? '@sepagian' : undefined"
            :avatar="isHome"
            :avatar-src="isHome ? '/avatar.webp' : undefined"
          />

          <img
            v-if="projectImage"
            :src="projectImage"
            :alt="headerTitle"
            loading="eager"
            decoding="async"
            class="aspect-video w-full rounded-lg object-cover"
          />

          <Content
            class="site-prose h-typography h-typography-prose contents"
          />

          <template v-if="isHome">
            <HButton size="lg" variant="primary" to="/contact">
              <Icon icon="gravity-ui:paper-plane" />
              <span>Say hi!</span>
            </HButton>
            <ProjectGrid />
          </template>

          <template v-else-if="isContact">
            <div v-if="email" class="flex flex-wrap items-center gap-2">
              <HButton size="lg" variant="primary" :to="`mailto:${email}`">
                <Icon icon="gravity-ui:paper-plane" />
                <span>Send an email</span>
              </HButton>
              <HButton size="lg" variant="ghost" @click="copyEmail">
                <span aria-live="polite">{{
                  copied ? "Copied!" : "Copy email"
                }}</span>
              </HButton>
            </div>

            <HItemCardGroup
              v-if="channels.length"
              layout="list"
              variant="transparent"
              aria-label="Contact channels"
              class="w-full min-w-0"
            >
              <HItemCard
                v-for="channel in channels"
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
          </template>

          <template v-else-if="isWritingIndex">
            <WritingList />
          </template>

          <template v-else-if="isWritingPost">
            <HButton size="sm" variant="ghost" to="/writing">
              <Icon icon="gravity-ui:arrow-left" />
              <span>Back</span>
            </HButton>
          </template>

          <template v-else-if="isProjectPost || isNotFound">
            <HButton size="sm" variant="ghost" to="/">
              <Icon icon="gravity-ui:arrow-left" />
              <span>Back</span>
            </HButton>
          </template>
        </PageShell>
      </div>
    </HMain>
    <Navbar />
  </HApp>
</template>
