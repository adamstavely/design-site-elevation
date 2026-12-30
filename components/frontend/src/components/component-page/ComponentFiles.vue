<template>
  <ul class="files">
    <li v-for="file in files" :key="file.title" class="file">
      <UiIconTile :name="file.icon" />
      <div class="grow min-w-0"><h3 class="font-semibold text-ink-strong">{{ file.title }}</h3><p class="text-ink-secondary">{{ file.body }}</p></div>
      <UiLink :href="file.href" external>Open<span class="sr-only"> {{ file.title }}</span></UiLink>
    </li>
  </ul>
</template>

<script setup>
import { UiIconTile, UiLink } from '../ui';

/** Where a component's design and code are. */
defineProps({
  /** Each { icon, title, body, href } */
  files: { type: Array, required: true },
});
</script>

<style scoped>
.files {
  @apply overflow-hidden rounded-card border border-line bg-surface-raised divide-y divide-line;
}
.file {
  @apply flex items-center gap-4 px-5 py-4;
}
</style>
