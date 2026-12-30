<template>
  <DocDemo label="An enlarged button with the focus ring: a line around it, and a gap between the two.">
    <div class="stage"><span class="button">Save report<DocPin n="1" class="line" /><DocPin n="2" class="gap" /></span></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.stage { display: grid; place-items: center; min-height: 190px; }
.button { position: relative; padding: 22px 36px; border-radius: 18px; background: var(--app-action); color: var(--app-text-on-action); font-size: 26px; line-height: 34px; font-weight: 500; white-space: nowrap; outline: 7px solid var(--tc-focus-ring); outline-offset: 7px; }
.line, .gap { position: absolute; box-shadow: 0 0 0 2px var(--tc-surface-raised); }
.line { right: -22px; top: -22px; }
.gap { left: -15px; top: calc(50% - 11px); }
</style>
