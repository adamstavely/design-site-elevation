<template>
  <PageSection title="Make it work for everyone" divided>
    <ul class="everyone">
      <li v-for="item in items" :key="item.title" class="everyone-item">
        <UiIconTile :name="item.icon" />
        <div class="min-w-0">
          <h3 class="everyone-title">{{ item.title }}</h3>
          <p class="everyone-body">{{ item.body }}<UiCite v-if="item.cite" :number="item.cite" /></p>
        </div>
      </li>
    </ul>
  </PageSection>
</template>

<script setup>
import PageSection from './PageSection.vue';
import UiCite from './UiCite.vue';
import UiIconTile from './UiIconTile.vue';

/**
 * The accessibility section every page of guidance has: always this title, always near the end.
 * Three to five things to do, each { icon, title, body, cite }. It's the app's match for `::: everyone` on the guidelines site.
 */
defineProps({
  items: { type: Array, required: true },
});
</script>

<style scoped>
.everyone {
  @apply rounded-card border border-line bg-surface-raised divide-y divide-line;
}
.everyone-item {
  @apply flex items-center gap-4 px-5 py-4;
}
.everyone-title {
  @apply font-semibold text-ink-strong;
}
.everyone-body {
  @apply text-ink-secondary;
}
</style>
