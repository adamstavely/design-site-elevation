<template>
  <div>
    <p class="picture-field-label">{{ label }}</p>
    <p class="picture-field-box" :class="{ 'picture-field-wrong': error }">{{ value }}</p>
    <p v-if="error" class="picture-field-error"><AppIcon name="circle-alert" class="text-sm" />{{ error }}</p>
  </div>
</template>

<script setup>
/** A small text field, drawn in a picture */
defineProps({
  label: { type: String, required: true },
  value: { type: String, default: '' },
  error: { type: String, default: '' },
});
</script>

<style scoped>
.picture-field-label {
  @apply mb-1 text-xs font-medium;
}
.picture-field-box {
  @apply h-8 px-2.5 py-1.5 rounded-control border border-line-control bg-surface-raised text-xs text-ink-secondary;
}
.picture-field-wrong {
  @apply border-danger;
}
.picture-field-error {
  @apply flex items-center gap-1 mt-1 text-xs text-danger;
}
</style>
