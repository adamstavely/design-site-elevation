<template>
  <ul class="kinds">
    <li v-for="kind in kinds" :key="kind.title" class="kind">
      <div class="kind-picture"><ComponentPicture :picture="kind.picture" /></div>
      <div class="px-5 py-4">
        <h3 class="font-semibold text-ink-strong">{{ kind.title }}</h3>
        <p class="text-sm text-ink-secondary">{{ kind.body }}</p>
      </div>
    </li>
  </ul>
</template>

<script setup>
import ComponentPicture from './ComponentPicture.vue';

/** The kinds a component comes in: a picture of each, its name and when to use it. */
defineProps({
  /** Each { title, body, picture } */
  kinds: { type: Array, required: true },
});
</script>

<style scoped>
.kinds {
  @apply grid sm:grid-cols-2 gap-4;
}
.kind {
  @apply flex flex-col min-w-0 overflow-hidden rounded-card border border-line bg-surface-raised;
}
.kind-picture {
  @apply flex-1 grid place-items-center min-h-40 p-5 border-b border-line bg-surface-sunken;
}
</style>
