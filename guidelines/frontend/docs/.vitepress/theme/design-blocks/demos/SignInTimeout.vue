<template>
  <DocDemo label="A 30-minute sign-in. A warning appears at 28 minutes, asking Are you still there, with buttons to stay signed in or sign out. At 30 minutes, the person is signed out.">
    <div class="card">
      <div class="bar"><i></i></div>
      <ul><li><strong>0 min</strong><span>Last activity <DocPin n="1" /></span></li><li><strong>28 min</strong><span>Warning <DocPin n="2" /></span></li><li><strong>30 min</strong><span>Signed out <DocPin n="3" /></span></li></ul>
    </div>
    <div class="dialog">
      <p class="title">Are you still there? <DocPin n="4" /></p>
      <p>You’ll be signed out in 2 minutes. Your draft is saved.</p>
      <div class="actions"><UiButton variant="primary">Stay signed in</UiButton><UiButton>Sign out</UiButton></div>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.card, .dialog { border: 1px solid var(--app-border); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); }
.card { padding: 20px; }
.bar { height: 14px; overflow: hidden; border-radius: var(--tc-radius-full); background: var(--tc-status-warning-solid); }
.bar i { display: block; width: 78%; height: 100%; background: var(--tc-accent); }
ul { display: grid; grid-template-columns: 1fr 14% auto; gap: 12px; margin: 10px 0 0; padding: 0; list-style: none; font-size: 13px; }
li { margin: 0; }
li .md-pin, .title .md-pin { margin-left: 4px; }
li { white-space: nowrap; }
li strong { display: block; color: var(--tc-text-strong); }
li span:not(.md-pin) { color: var(--tc-text-secondary); }
.dialog { max-width: 380px; margin: 22px auto 0; padding: 22px; border-color: var(--tc-border-strong); box-shadow: var(--app-shadow-lg); color: var(--tc-text-secondary); }
.title { margin-bottom: 4px; font-size: 16px; font-weight: 600; color: var(--tc-text-strong); }
.actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px; }
@media (max-width: 640px) { ul { grid-template-columns: 1fr; } }
</style>
