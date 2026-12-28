<script setup lang="ts">
import { Icon } from "@iconify/vue";
</script>
<template>
  <HActionBar default-open :ui="{ toolbar: 'p-1 px-1 max-sm:p-1 max-sm:px-1' }">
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
        class="text-muted data-[active=true]:text-foreground"
      />
      <HButton
        size="sm"
        variant="ghost"
        label="About"
        to="/about"
        class="text-muted data-[active=true]:text-foreground"
      />
    </template>
    <template #suffix="{ labelClass }">
      <HButton size="sm" variant="secondary" to="/contact">
        <Icon icon="gravity-ui:paper-plane" />
        <span :class="labelClass">Contact me</span>
      </HButton>
    </template>
  </HActionBar>
</template>
