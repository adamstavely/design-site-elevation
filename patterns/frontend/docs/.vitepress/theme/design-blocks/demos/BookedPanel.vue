<template>
  <DocDemo label="A panel with a green check: You’re booked for May 4. We’ve emailed you the details.">
    <div class="done md-example"><AppIcon name="circle-check" /><strong>You’re booked for May 4</strong><p>We’ve emailed you the details.</p></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
</script>

<style scoped>
.done { display: grid; justify-items: center; font-size: 13px; text-align: center; color: var(--tc-text-secondary); }
.app-icon { font-size: 30px; color: var(--tc-status-success-fg); }
strong { margin-top: 4px; font-weight: 600; color: var(--tc-text-strong); }
</style>
