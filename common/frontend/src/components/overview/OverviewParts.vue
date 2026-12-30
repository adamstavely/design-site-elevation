<template>
  <ol>
    <li v-for="(part, index) in parts" :key="part.title" class="part">
      <PictureMark :number="index + 1" />
      <div class="min-w-0">
        <h3 class="part-title">{{ part.title }}</h3>
        <p v-if="part.text" class="part-text">{{ part.text }}</p>
        <ul v-else class="part-links">
          <li v-for="page in part.pages" :key="page.title" class="part-item"><OverviewLink :page="page" class="part-link" /></li>
        </ul>
      </div>
    </li>
  </ol>
</template>

<script setup>
import OverviewLink from './OverviewLink.vue';
import PictureMark from './PictureMark.vue';

/** The numbered list beside an overview's picture: { title, pages } or { title, text }. It carries every link, so it works without the picture. */
defineProps({
  parts: { type: Array, required: true },
});
</script>

<style scoped>
.part {
  @apply flex items-start gap-3 py-2.5 border-t border-line;
}
.part-title {
  @apply text-base font-semibold text-ink-strong;
}
.part-text {
  @apply py-0.5 text-sm leading-5 text-ink-muted;
}
.part-links {
  @apply flex flex-wrap text-sm leading-5;
}
/* The dot stays with the link before it, so a line never starts with one */
.part-item:not(:last-child)::after {
  @apply mx-1 text-ink-muted;
  content: '·' / '';
}
.part-link {
  @apply inline-block py-0.5 rounded-mark text-link hover:underline underline-offset-4;
}
</style>
