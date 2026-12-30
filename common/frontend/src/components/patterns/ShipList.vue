<template>
  <div class="ship"><UiCheckbox v-for="item in items" :key="item" v-model="done" :value="item"><PatternText :text="item" /></UiCheckbox></div>
</template>

<script setup>
import { ref } from 'vue';
import { UiCheckbox } from '../ui';
import PatternText from './PatternText.vue';

/** Things to check before something goes live, as checkboxes. Ticks last while the page is open. */
defineProps({
  items: { type: Array, required: true },
});

const done = ref([]);
</script>

<style scoped>
.ship {
  @apply grid sm:grid-cols-2 gap-x-6 gap-y-3 rounded-card border border-line bg-surface-raised p-5;
}
</style>
