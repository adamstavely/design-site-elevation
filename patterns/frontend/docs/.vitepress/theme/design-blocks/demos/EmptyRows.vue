<template>
  <DocDemo :label="state ? `A message: ${state.title}. ${state.text} Button: ${state.action}.` : 'A list that’s loading: three gray lines.'">
    <div class="state md-example">
      <template v-if="state"><strong>{{ state.title }}</strong><p class="text">{{ state.text }}</p><UiButton size="sm" variant="primary">{{ state.action }}</UiButton></template>
      <template v-else><i></i><i></i><i></i></template>
    </div>
  </DocDemo>
</template>

<script setup>
import { computed } from 'vue';
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';

/** What to show where the content would be: empty, loading, problem, page or unsaved */
const props = defineProps({ kind: { type: String, required: true } });
const states = {
  empty: { title: 'No permits yet', text: 'They’ll show up here.', action: 'Add a permit' },
  problem: { title: 'We couldn’t load these', text: 'Your permits are safe.', action: 'Try again' },
  page: { title: 'We couldn’t load your permits', text: 'They’re safe. This is our problem.', action: 'Try again' },
  unsaved: { title: 'We couldn’t save that', text: 'Your changes are still here.', action: 'Try again' },
};
const state = computed(() => states[props.kind]);
</script>

<style scoped>
.state { display: grid; justify-items: center; font-size: 13px; text-align: center; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.state .text { margin: 2px 0 10px; color: var(--tc-text-secondary); }
i { display: block; width: 160px; height: 10px; border-radius: 5px; background: var(--tc-border-strong); }
i + i { margin-top: 10px; }
</style>
