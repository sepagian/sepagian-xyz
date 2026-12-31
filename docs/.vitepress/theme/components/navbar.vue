<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { useRoute } from "vitepress";
import { computed } from "vue";

const route = useRoute();
const isWritingActive = computed(
  () => route.path === "/writing" || route.path.startsWith("/writing/")
);
const isAboutActive = computed(() => route.path === "/about");
const isContactActive = computed(() => route.path === "/contact");
</script>
<template>
  <HActionBar default-open>
    <template #prefix="{ labelClass }">
      <HButton size="sm" variant="ghost" to="/">
        <Icon icon="gravity-ui:house" />
        <span :class="labelClass">Home</span>
      </HButton>
    </template>
    <template #default>
      <HButton
        size="sm"
        variant="ghost"
        label="Writing"
        to="/writing"
        :active="isWritingActive"
        class="text-muted data-[active=true]:text-foreground"
      />
      <HButton
        size="sm"
        variant="ghost"
        label="About"
        to="/about"
        :active="isAboutActive"
        class="text-muted data-[active=true]:text-foreground"
      />
    </template>
    <template #suffix="{ labelClass }">
      <HButton
        size="sm"
        :variant="isContactActive ? 'primary' : 'secondary'"
        to="/contact"
      >
        <Icon icon="gravity-ui:paper-plane" />
        <span :class="labelClass">Contact me</span>
      </HButton>
    </template>
  </HActionBar>
</template>
