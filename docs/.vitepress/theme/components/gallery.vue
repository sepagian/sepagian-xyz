<template>
  <div class="grid min-w-0 grid-cols-2 gap-2 py-4">
    <slot />
  </div>
</template>

<style scoped>
:deep(p) {
  display: contents;
}

:deep(img) {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0.5rem;
}

:deep(.full) {
  grid-column: span 2;
}
</style>
