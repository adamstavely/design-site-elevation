<template>
  <DocDemo :label="described">
    <div class="choices md-example">
      <RadioLine v-for="([words, note], i) in options" :key="words" :on="!!note && i === 0" :note="note">{{ words }}</RadioLine>
      <p v-if="more" class="more">{{ more }}</p>
    </div>
  </DocDemo>
</template>

<script setup>
import { computed } from 'vue';
import DocDemo from './DocDemo.vue';
import RadioLine from './RadioLine.vue';

/** Choices to pick one from: [words, note]. A note on the first one means it's suggested, so it's already picked */
const props = defineProps({ options: { type: Array, required: true }, more: { type: String, default: '' } });
const described = computed(() => `Choices: ${props.options.map(([words, note], i) => `${words}${note ? `, ${note.toLowerCase()}${i ? '' : ', picked'}` : ''}`).join('; ')}.${props.more ? ` Link: ${props.more}.` : ''}`);
</script>

<style scoped>
.choices { display: grid; gap: 9px; width: 250px; max-width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); }
.more { font-size: 13px; color: var(--app-link); text-align: left; text-decoration: underline; text-underline-offset: 3px; }
</style>
