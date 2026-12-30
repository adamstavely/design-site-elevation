<template>
  <section v-if="matches.length" class="not-found-section" :aria-labelledby="`${id}-matches`">
    <h2 :id="`${id}-matches`" class="not-found-title">{{ matches.length === 1 ? 'Did you mean this?' : 'Did you mean one of these?' }}</h2>
    <p class="not-found-text">{{ matches.length === 1 ? 'The closest match' : 'The closest matches' }} to the address you used.</p>
    <UiPageList :pages="matches" class="not-found-list" />
  </section>

  <section class="not-found-section" :aria-labelledby="`${id}-start`">
    <h2 :id="`${id}-start`" class="not-found-title">{{ matches.length ? 'Or start from here' : 'Start from here' }}</h2>
    <ul class="not-found-tiles">
      <li v-for="page in popular" :key="page.title"><PageTile :page="page" /></li>
    </ul>
  </section>

  <PageCta class="not-found-section" title="Did one of our links send you here?" body="Tell us which one and we’ll fix it. We’ll fill in the address for you.">
    <slot name="report" />
  </PageCta>
</template>

<script setup>
import { useId } from 'vue';
import PageCta from '../ui/PageCta.vue';
import UiPageList from '../ui/UiPageList.vue';
import PageTile from './PageTile.vue';

/**
 * What to do when a page doesn't exist: the closest pages, places to start, and
 * a way to report the link (a button in the `report` slot). Under the hero of
 * both "page not found" pages, the app's and the guidelines site's.
 */
defineProps({
  /** Pages like the address, for UiPageList. May be empty */
  matches: { type: Array, default: () => [] },
  /** Pages for PageTile */
  popular: { type: Array, required: true },
});

const id = useId();
</script>

<style scoped>
.not-found-section {
  @apply mt-12;
}
.not-found-section + .not-found-section {
  @apply mt-14;
}
.not-found-list {
  @apply mt-5;
}
.not-found-title {
  @apply text-lg font-semibold tracking-tight text-ink-strong;
}
.not-found-text {
  @apply mt-1 text-ink-secondary;
}
.not-found-tiles {
  @apply grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5 p-0 list-none;
}
.not-found-tiles > li {
  @apply grid;
}
</style>
