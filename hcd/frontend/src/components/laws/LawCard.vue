<template>
  <router-link :to="`/hcd/laws-of-ux/${law.id}`" class="law-card">
    <span class="law-card-picture"><LawScene :parts="law.scene" /></span>
    <span class="law-card-text">
      <span class="law-card-see">{{ law.see }}</span>
      <span class="law-card-name">{{ law.name }}<AppIcon name="arrow-right" class="text-sm" /></span>
    </span>
  </router-link>
</template>

<script setup>
import { AppIcon } from '../ui';
import LawScene from './LawScene.vue';

/** A law you can see for yourself: its picture, what to notice in it, and a link to the law */
defineProps({
  /** One of data/lawsOfUX.js */
  law: { type: Object, required: true },
});
</script>

<style scoped>
.law-card {
  @apply flex flex-col h-full overflow-hidden rounded-card border border-line bg-surface-raised transition-colors hover:border-accent-border;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus;
}
.law-card-picture {
  @apply block h-44 border-b border-line bg-surface-sunken p-2;
}
.law-card-text {
  @apply flex flex-col gap-1.5 px-5 py-4;
}
.law-card-see {
  @apply text-sm text-ink-secondary;
}
.law-card-name {
  @apply inline-flex items-center gap-1.5 font-semibold text-link;
}
.law-card:hover .law-card-name {
  @apply underline underline-offset-4;
}
</style>
