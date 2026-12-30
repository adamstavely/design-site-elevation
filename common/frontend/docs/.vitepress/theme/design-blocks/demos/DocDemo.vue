<template>
  <div class="md-demo" :class="{ 'md-demo--plain': plain }" role="img" :aria-label="label">
    <div class="md-demo__inner" inert><slot /></div>
  </div>
</template>

<script setup>
/** A picture made of real components: read as one image with its label, and skipped by the keyboard. `plain` leaves out the grid panel behind it. */
defineProps({ label: { type: String, required: true }, plain: { type: Boolean, default: false } });
</script>
