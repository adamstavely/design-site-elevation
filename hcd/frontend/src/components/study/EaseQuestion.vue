<template>
  <UiDialog :open="open" title="One question" size="full" @update:open="$emit('update:open', $event)">
    <div v-if="!thanked" class="ask">
      <p :id="questionId" class="ask-title">{{ EASE_QUESTION }}</p>
      <div class="grid w-full gap-3">
        <div class="ask-scale" role="radiogroup" :aria-labelledby="questionId" :aria-describedby="error ? errorId : undefined">
          <label v-for="option in EASE" :key="option.value" class="ask-option">
            <input v-model="choice" type="radio" class="sr-only" :name="name" :value="option.value" :aria-label="option.srLabel" />
            {{ option.label }}
          </label>
        </div>
        <p class="flex justify-between text-md text-ink" aria-hidden="true"><span>Very difficult</span><span>Very easy</span></p>
      </div>
      <div class="grid justify-items-center gap-3">
        <UiButton variant="primary" icon="check" @click="finish">Done</UiButton>
        <p :id="errorId" class="min-h-5 text-base text-danger" role="alert">{{ error }}</p>
      </div>
    </div>
    <div v-else class="ask">
      <p ref="thanks" tabindex="-1" class="ask-title focus:outline-none">Thank you</p>
      <p class="text-md">Please hand the tablet back.</p>
      <UiButton icon="arrow-left" @click="$emit('update:open', false)">Back to recording</UiButton>
    </div>
  </UiDialog>
</template>

<script setup>
import { nextTick, ref, useId, watch } from 'vue';
import { UiButton, UiDialog } from '../ui';
import { EASE, EASE_QUESTION } from './ease.js';

/** The ease question on a screen of its own, to hand to the person taking part. It shows nothing about them or anyone else. */
const props = defineProps({
  open: { type: Boolean, default: false },
});
const emit = defineEmits(['update:open', 'answer']);

const name = useId();
const questionId = useId();
const errorId = useId();
const choice = ref(null);
const error = ref('');
const thanked = ref(false);
const thanks = ref(null);

watch(
  () => props.open,
  (open) => {
    if (!open) return;
    choice.value = null;
    error.value = '';
    thanked.value = false;
  },
);
watch(choice, () => {
  error.value = '';
});

const finish = async () => {
  if (!choice.value) {
    error.value = 'Choose a number first.';
    return;
  }
  emit('answer', choice.value);
  thanked.value = true;
  await nextTick();
  thanks.value?.focus();
};
</script>

<style scoped>
.ask {
  @apply flex flex-col items-center justify-center flex-1 w-full max-w-4xl gap-8 mx-auto text-center;
}
.ask-title {
  @apply max-w-2xl text-2xl font-semibold tracking-tight text-ink-strong;
}
.ask-scale {
  @apply grid grid-cols-7 gap-2 sm:gap-3;
}
.ask-option {
  @apply relative grid place-items-center h-20 rounded-card border border-line-control bg-surface-control text-xl font-semibold text-ink cursor-pointer hover:border-line-control-hover;
}
.ask-option:has(:checked) {
  @apply border-line-selected bg-fill-selected text-accent-text ring-1 ring-inset ring-line-selected;
}
.ask-option:has(:focus-visible) {
  @apply outline outline-2 outline-offset-2 outline-focus;
}
</style>
