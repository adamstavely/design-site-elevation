<template>
  <div class="try">
    <div class="try-top">
      <UiGridPanel flush class="try-preview">
        <div class="try-card"><component :is="tryIt.component" v-model="value" v-bind="tryIt.props(values)" /></div>
      </UiGridPanel>
      <div class="try-settings">
        <h3 class="font-semibold text-ink-strong">Change it</h3>
        <template v-for="setting in tryIt.settings" :key="setting.name">
          <UiInput v-if="setting.kind === 'text'" v-model="values[setting.name]" :label="setting.label" size="sm" />
          <UiSelect v-else-if="setting.kind === 'choice'" v-model="values[setting.name]" :label="setting.label" :options="setting.options" size="sm" />
          <UiCheckbox v-else v-model="values[setting.name]" :label="setting.label" />
        </template>
      </div>
    </div>
    <UiCodeTabs v-model="framework" :tabs="tabs" :label="`${title} code`" class="try-code" />
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue';
import { FRAMEWORKS } from '../../data/patternSnippets.js';
import { UiCheckbox, UiCodeTabs, UiGridPanel, UiInput, UiSelect } from '../ui';

/** The component, working, beside its settings, with the code for what's showing. */
const props = defineProps({
  title: { type: String, required: true },
  /** { component, value, settings, props(values), code(values) }: see data/components/textInput.js */
  tryIt: { type: Object, required: true },
});

const value = ref(props.tryIt.value);
const values = reactive(Object.fromEntries(props.tryIt.settings.map(({ name, start }) => [name, start])));

const framework = ref('vue');
const tabs = computed(() => {
  const code = props.tryIt.code(values);
  return FRAMEWORKS.filter((f) => code[f.value]).map((f) => ({ ...f, code: code[f.value] }));
});
</script>

<style scoped>
.try {
  @apply overflow-hidden rounded-card border border-line bg-surface-raised;
}
.try-top {
  @apply grid sm:grid-cols-7 lg:grid-cols-3;
}
.try-preview {
  @apply grid place-items-center sm:col-span-4 lg:col-span-2;
}
.try-card {
  @apply w-full max-w-xs rounded-card border border-line bg-surface-raised p-4;
}
.try-settings {
  @apply flex flex-col gap-3 min-w-0 p-5 border-t border-line sm:border-t-0 sm:border-l sm:col-span-3 lg:col-span-1;
}
.try-code {
  @apply rounded-none;
}
</style>
