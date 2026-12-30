<template>
  <div class="input-anatomy" inert>
    <div class="input-part">
      <span class="input-line"><strong class="input-label">Email</strong><PartPin :number="1" /></span>
      <span class="input-line"><span class="input-box" /><PartPin :number="2" /></span>
      <span class="input-line input-hint">We’ll send your receipt here<PartPin :number="3" /></span>
    </div>
    <div class="input-part">
      <strong class="input-label">Email</strong>
      <span class="input-box input-box-wrong">alex@</span>
      <span class="input-line input-error"><span class="min-w-0">Enter an email address, like name@example.com</span><PartPin :number="4" /></span>
    </div>
  </div>
</template>

<script setup>
import PartPin from '../patterns/PartPin.vue';

/** A text input with its parts numbered. Drawn, so the numbers can sit beside each part: keep it looking like UiInput and UiField. */
</script>

<style scoped>
.input-anatomy {
  @apply flex flex-col gap-5 w-full max-w-xs rounded-card border border-line bg-surface-raised p-4;
}
.input-part {
  @apply flex flex-col gap-2;
}
.input-line {
  @apply flex items-center gap-2 min-w-0;
}
.input-label {
  @apply text-xs font-semibold text-ink-secondary;
}
.input-box {
  @apply flex items-center flex-1 min-w-0 min-h-field px-3 rounded-field border border-line-control bg-surface-control text-base text-ink;
}
.input-box-wrong {
  @apply flex-none border-danger-solid;
}
.input-hint {
  @apply text-xs text-ink-muted;
}
.input-error {
  @apply text-xs font-medium text-danger;
}
</style>
