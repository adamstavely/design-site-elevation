<template>
  <div class="md-demo">
    <div class="sizes">
      <UiInput :model-value="px" type="number" step="any" label="Pixels" @update:model-value="fromPx" />
      <AppIcon name="arrow-left-right" class="between" />
      <UiInput :model-value="rem" type="number" step="any" label="rem" @update:model-value="fromRem" />
    </div>
    <div class="note"><slot /></div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import UiInput from '../../../../../src/components/ui/UiInput.vue';

/** A working converter: change either number and the other follows. The slot is the line under it. Other units are in the app's PX converter. */
const px = ref('24');
const rem = ref('1.5');
// 1rem is 16px unless the reader changed it. An empty or unfinished number clears the other one
const convert = (value, by) => (value === '' || !Number.isFinite(Number(value)) ? '' : String(Number((Number(value) * by).toFixed(4))));
const fromPx = (value) => {
  px.value = value;
  rem.value = convert(value, 1 / 16);
};
const fromRem = (value) => {
  rem.value = value;
  px.value = convert(value, 16);
};
</script>

<style scoped>
.sizes { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: end; gap: 16px; padding: 18px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); }
.between { margin-bottom: 8px; font-size: 18px; color: var(--tc-text-secondary); }
.note { margin-top: 12px; font-size: 13px; color: var(--tc-text-secondary); }
@media (max-width: 480px) { .sizes { grid-template-columns: minmax(0, 1fr); } .between { margin: 0; justify-self: center; rotate: 90deg; } }
</style>
