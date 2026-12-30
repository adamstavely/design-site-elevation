<template>
  <ol class="moments">
    <li v-for="moment in moments" :key="moment.title" class="moment">
      <div class="moment-picture"><PatternPicture :parts="moment.picture" :bare="moment.bare" /></div>
      <div class="moment-words">
        <h3 class="mb-2.5 text-md font-semibold text-ink-strong">{{ moment.title }}</h3>
        <dl class="moment-list">
          <template v-for="[term, key] in ROWS" :key="key"><dt>{{ term }}</dt><dd><PatternText :text="moment[key]" /></dd></template>
        </dl>
      </div>
    </li>
  </ol>
</template>

<script setup>
import PatternPicture from './PatternPicture.vue';
import PatternText from './PatternText.vue';

/** What a pattern does as someone uses it: a picture of each moment beside what they see, what a screen reader says and what the code does. The words cover the pictures. */
defineProps({
  /** Each { title, picture, bare?, see, hear, code } */
  moments: { type: Array, required: true },
});

const ROWS = [
  ['They see', 'see'],
  ['They hear', 'hear'],
  ['The code', 'code'],
];
</script>

<style scoped>
.moments {
  @apply overflow-hidden rounded-card border border-line bg-surface-raised divide-y divide-line;
}
.moment {
  @apply grid sm:grid-cols-7;
}
.moment-picture {
  @apply grid place-items-center min-w-0 sm:col-span-3 p-5 bg-surface-sunken border-line sm:border-r;
}
.moment-words {
  @apply min-w-0 sm:col-span-4 p-5;
}
.moment-list {
  @apply grid gap-x-3 gap-y-2 sm:grid-cols-4;
}
.moment-list dt {
  @apply text-sm text-ink-secondary;
}
.moment-list dd {
  @apply mb-1 sm:mb-0 sm:col-span-3 text-ink;
}
</style>
