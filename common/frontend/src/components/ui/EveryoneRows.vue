<template>
  <ul class="everyone">
    <li v-for="item in items" :key="item.title" class="everyone-item">
      <UiIconTile :name="item.icon" />
      <div class="min-w-0">
        <h3 class="everyone-title">{{ item.title }}</h3>
        <p class="everyone-body"><slot :item="item">{{ item.body }}<UiCite v-if="item.cite" :number="item.cite" :again="item.again" /></slot></p>
      </div>
    </li>
  </ul>
</template>

<script setup>
import UiCite from './UiCite.vue';
import UiIconTile from './UiIconTile.vue';

/**
 * The rows of a "Make it work for everyone" section, each { icon, title, body, cite, again }.
 * Vue pages use EveryoneSection, which adds the title. MarkdownViewer uses this for `::: everyone`, with its own body in the slot.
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
