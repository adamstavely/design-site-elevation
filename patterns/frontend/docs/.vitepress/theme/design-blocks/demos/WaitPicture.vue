<template>
  <DocDemo :label="described">
    <div class="wait md-example">
      <p v-if="kind === 'spinner'" class="spinner"><AppIcon name="loader-circle" />{{ text }}</p>
      <div v-else-if="kind === 'shapes'" class="shapes"><p v-for="n in 2" :key="n"><b></b><span><i></i><i class="short"></i></span></p></div>
      <div v-else class="bar"><p><span>{{ text }}</span><strong>64%</strong></p><svg class="track" viewBox="0 0 100 4" preserveAspectRatio="none"><rect class="rest" width="100" height="4" /><rect class="fill" width="64" height="4" /></svg><p v-if="note" class="note">{{ note }}</p></div>
    </div>
  </DocDemo>
</template>

<script setup>
import { computed } from 'vue';
import DocDemo from './DocDemo.vue';

/** Something on its way: a spinner, gray shapes or a progress bar */
const props = defineProps({ kind: { type: String, required: true }, text: { type: String, default: '' }, note: { type: String, default: '' } });
const described = computed(() => ({ spinner: `A spinner: ${props.text}`, shapes: 'Gray shapes, like two rows of a list.', bar: `A progress bar: ${props.text}, 64%. ${props.note}` })[props.kind]);
</script>

<style scoped>
.wait { width: 200px; max-width: 100%; font-size: 13px; }
.spinner { display: flex; align-items: center; justify-content: center; gap: 8px; }
.spinner .app-icon { font-size: 17px; }
.shapes { display: grid; gap: 9px; }
.shapes p { display: flex; align-items: center; gap: 9px; }
b { width: 24px; height: 24px; border-radius: var(--app-radius-md); background: var(--tc-border-strong); }
.shapes span { display: grid; flex: 1; gap: 5px; }
i { height: 6px; border-radius: 3px; background: var(--tc-border-strong); }
.short { width: 60%; }
.bar p { display: flex; justify-content: space-between; gap: 12px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.track { display: block; width: 100%; height: 8px; margin-top: 7px; border-radius: var(--tc-radius-full); }
.rest { fill: var(--tc-fill-default); }
.fill { fill: var(--tc-accent); }
.bar .note { margin-top: 6px; color: var(--tc-text-secondary); }
</style>
