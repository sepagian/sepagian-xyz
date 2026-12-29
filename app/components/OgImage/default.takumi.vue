<script setup lang="ts">
const fallbackDescription =
  "An occasional builder with an interest in software, design, and everyday life. His work is driven by curiosity, a love for exploring ideas, and a belief that the little details can make a difference.";

defineProps<{
  title?: string;
  description?: string;
}>();
</script>

<template>
  <div
    class="flex h-full w-full flex-col items-start justify-between gap-10 bg-[#cb30e0] p-16 font-['Inter'] font-normal text-black"
  >
    <span class="text-[36px] leading-normal font-medium">@sepagian</span>

    <p
      class="m-0 w-full text-[58px] leading-14 font-bold wrap-anywhere uppercase"
    >
      {{ description || fallbackDescription }}
    </p>
  </div>
</template>
