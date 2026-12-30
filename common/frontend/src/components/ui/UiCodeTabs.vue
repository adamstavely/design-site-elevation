<template>
  <UiCodeBlock :code="current.code" :label="`${label}, ${current.label}`" :panel="panel" full>
    <template #label>
      <div class="code-tabs" role="tablist" :aria-label="label">
        <button
          v-for="(tab, index) in tabs"
          :id="tabId(tab.value)"
          :key="tab.value"
          ref="buttons"
          type="button"
          role="tab"
          class="code-tab"
          :aria-selected="tab.value === current.value"
          :aria-controls="tab.value === current.value ? panel.id : undefined"
          :tabindex="tab.value === current.value ? 0 : -1"
          @click="emit('update:modelValue', tab.value)"
          @keydown="onKey($event, index)"
        >
          {{ tab.label }}
        </button>
      </div>
    </template>
  </UiCodeBlock>
</template>

<script setup>
import { computed, nextTick, ref, useId } from 'vue';
import UiCodeBlock from './UiCodeBlock.vue';

/** The same code in several languages: one dark block with a tab for each { value, label, code }, and one Copy button. Arrow keys move between tabs. */
const props = defineProps({
  modelValue: { type: String, required: true },
  tabs: { type: Array, required: true },
  /** What the code is, for assistive technology */
  label: { type: String, required: true },
});
const emit = defineEmits(['update:modelValue']);

const base = useId();
const buttons = ref([]);
const tabId = (value) => `${base}-tab-${value}`;
const current = computed(() => props.tabs.find((tab) => tab.value === props.modelValue) ?? props.tabs[0]);
const panel = computed(() => ({ role: 'tabpanel', id: `${base}-panel`, 'aria-labelledby': tabId(current.value.value) }));

const onKey = async (event, index) => {
  const last = props.tabs.length - 1;
  const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  emit('update:modelValue', props.tabs[next].value);
  await nextTick();
  buttons.value[next]?.focus();
};
</script>

<style scoped>
.code-tabs {
  @apply flex flex-wrap gap-1 -ml-2;
}
.code-tab {
  @apply h-7 px-2.5 rounded-control text-xs font-medium text-codeblock-muted hover:text-codeblock-ink;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 outline-focus;
}
.code-tab[aria-selected='true'] {
  @apply bg-codeblock-line font-semibold text-codeblock-ink;
}
</style>
