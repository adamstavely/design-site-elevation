<template>
  <AppPicture title="What I remember" icon="brain" label="A page called What I remember. A switch, turned on, remembers things between chats. Under it are three memories: You travel from Denver, told on May 2. You like an aisle seat, from the last three trips. Use miles, not kilometers, set by the person. Each has Change and Forget buttons. At the bottom are Forget everything and a link to download a copy.">
    <div class="switch"><div><p><strong>Remember things between chats</strong></p><p class="from">When this is off, every chat starts fresh.</p></div><UiSwitch model-value /><DocPin n="1" /></div>
    <ul class="list">
      <li v-for="m in memories" :key="m.text">
        <div><p class="text">{{ m.text }} <DocPin v-if="m.pin === 2" n="2" /></p><p class="from">{{ m.from }} <DocPin v-if="m.pin === 3" n="3" /></p></div>
        <UiButton size="sm">Change</UiButton><UiButton size="sm">Forget</UiButton><span class="slot"><DocPin v-if="m.pin === 2" n="4" /></span>
      </li>
    </ul>
    <div class="foot"><UiButton size="sm">Forget everything</UiButton><DocPin n="5" /><span class="link">Download a copy</span></div>
  </AppPicture>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import UiSwitch from '../../../../../src/components/ui/UiSwitch.vue';
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';

const memories = [
  { text: 'You travel from Denver', from: 'You told me on May 2', pin: 2 },
  { text: 'You like an aisle seat', from: 'From your last three trips', pin: 3 },
  { text: 'Use miles, not kilometers', from: 'You set this' },
];
</script>

<style scoped>
.switch { display: flex; align-items: center; gap: 12px; }
.switch > div { flex: 1; }
/* The switch slides with a Tailwind transform, whose starting values this site doesn’t load */
.switch :deep(.ui-switch-thumb) { transform: translateX(16px); }
.from { font-size: 13px; color: var(--tc-text-secondary); }
.list { overflow: hidden; border: 1px solid var(--app-border); border-radius: var(--app-radius-lg); }
li { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0; padding: 12px 14px; }
li + li { border-top: 1px solid var(--app-border); }
li > div { flex: 1 1 180px; }
.text { font-weight: 500; color: var(--tc-text-strong); }
.slot { width: 22px; }
.foot { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.link { margin-left: auto; color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
</style>
