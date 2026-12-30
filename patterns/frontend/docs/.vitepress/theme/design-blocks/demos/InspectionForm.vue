<template>
  <DocDemo label="A form called Book an inspection. Business name: Main Street café. Phone number, with the help text We’ll only call about this visit, in a short box. What time suits you? Morning, 8 to 12, which is chosen, or Afternoon, 1 to 5. Buttons: Book inspection, Cancel.">
    <div class="form">
      <p class="title">Book an inspection <DocPin n="1" /></p>
      <FieldBox label="Business name" value="Main Street café"><DocPin n="2" /></FieldBox>
      <FieldBox label="Phone number" value="415 555" help="We’ll only call about this visit" size="medium"><DocPin n="3" /></FieldBox>
      <div><p class="ask">What time suits you? <DocPin n="4" /></p><p class="choice"><i class="on"></i>Morning, 8 to 12</p><p class="choice"><i></i>Afternoon, 1 to 5</p></div>
      <p class="actions"><UiButton size="sm" variant="primary">Book inspection</UiButton><UiButton size="sm">Cancel</UiButton><DocPin n="5" /></p>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import FieldBox from './FieldBox.vue';
</script>

<style scoped>
.form { display: grid; gap: 18px; max-width: 440px; box-sizing: border-box; margin: 0 auto; padding: 22px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 13px; }
.title { font-size: 18px; font-weight: 600; color: var(--tc-text-strong); }
.ask { margin-bottom: 3px; font-weight: 600; color: var(--tc-text-strong); }
.choice { display: flex; align-items: center; gap: 10px; padding: 5px 0; }
i { box-sizing: border-box; width: 16px; height: 16px; border: 1px solid var(--tc-border-control); border-radius: var(--tc-radius-full); background: var(--tc-surface-raised); }
.on { border: 5px solid var(--tc-accent); }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
</style>
