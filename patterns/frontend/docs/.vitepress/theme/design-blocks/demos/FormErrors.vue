<template>
  <DocDemo label="A form after a mistake. A box at the top says There’s one thing to fix, with a link: Enter a phone number with 10 digits. The same words are above the phone number field, which still has what was typed: 415 555.">
    <div class="form">
      <div class="summary"><p><strong>There’s one thing to fix</strong> <DocPin n="1" /></p><p class="link">{{ message }}</p></div>
      <FieldBox label="Phone number" value="415 555" help="We’ll only call about this visit" :error="message" size="medium"><template #error><DocPin n="2" /></template></FieldBox>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import FieldBox from './FieldBox.vue';

const message = 'Enter a phone number with 10 digits';
</script>

<style scoped>
.form { display: grid; gap: 18px; max-width: 440px; box-sizing: border-box; margin: 0 auto; padding: 22px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 13px; }
.summary { padding: 12px 14px; border: 2px solid var(--tc-status-danger-fg); border-radius: var(--app-radius-lg); }
strong { font-size: 14px; font-weight: 600; color: var(--tc-text-strong); }
.link { margin-top: 4px; font-weight: 500; color: var(--tc-status-danger-fg); text-decoration: underline; text-underline-offset: 2px; }
</style>
