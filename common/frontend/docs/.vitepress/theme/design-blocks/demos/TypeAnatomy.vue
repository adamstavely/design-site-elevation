<template>
  <DocDemo label="A small page. Its title is Event permits. Under it, a section heading, Before you apply, a line of body text with a link, and a field labeled Event name.">
    <div class="sheet">
      <p class="title">Event permits <DocPin n="1" /></p>
      <p class="heading">Before you apply <DocPin n="2" /></p>
      <p>Tell us where and when. It takes about ten minutes. <DocPin n="3" /></p>
      <p><span class="link">See what you’ll need</span> <DocPin n="4" /></p>
      <div><p class="label">Event name <DocPin n="5" /></p><div class="field">Elm Street fair</div></div>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.sheet { display: grid; gap: 12px; max-width: 460px; box-sizing: border-box; margin: 0 auto; padding: 24px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 14px; line-height: 20px; color: var(--tc-text-primary); }
.title { font-size: 24px; line-height: 32px; font-weight: 600; letter-spacing: -0.02em; color: var(--tc-text-strong); }
.heading { margin-top: 8px; font-size: 20px; line-height: 28px; font-weight: 600; letter-spacing: -0.02em; color: var(--tc-text-strong); }
.link { color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
.label { margin-bottom: 4px; font-size: 12px; line-height: 16px; font-weight: 600; color: var(--tc-text-strong); }
.field { padding: 8px 12px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-field); }
</style>
