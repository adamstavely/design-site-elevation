<template>
  <DocDemo plain :label="moments[at]">
    <div class="panel"><div class="screen">
      <UiButton v-if="at === 'instant'" size="sm" variant="primary" class="pressed">Save</UiButton>
      <p v-else-if="at === 'second'" class="line"><AppIcon name="loader-circle" />Saving…</p>
      <div v-else-if="at === 'ten'" class="bar"><p><span>Uploading 3 photos</span><strong>64%</strong></p><svg class="track" viewBox="0 0 100 4" preserveAspectRatio="none"><rect class="rest" width="100" height="4" /><rect class="fill" width="64" height="4" /></svg><p class="note"><span>About 20 seconds left</span><span class="stop">Stop</span></p></div>
      <template v-else><p>We’ll email you when it’s ready.</p><UiButton size="sm">Carry on</UiButton></template>
    </div></div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';

/** What to show at each point of a wait: instant, second, ten or minute */
defineProps({ at: { type: String, required: true } });
const moments = {
  instant: 'A Save button, darker while it’s pressed.',
  second: 'A spinner: Saving…',
  ten: 'A progress bar: Uploading 3 photos, 64%. About 20 seconds left. Link: Stop.',
  minute: 'A message: We’ll email you when it’s ready. Button: Carry on.',
};
</script>

<style scoped>
.panel { padding: 14px; border: 1px solid var(--app-accent-border); border-radius: var(--app-radius-xl); background-color: var(--tc-accent-subtle); background-image: var(--md-grid); background-size: 24px 24px; }
.screen { display: grid; grid-template-columns: minmax(0, 1fr); place-items: center; gap: 9px; min-height: 64px; box-sizing: border-box; padding: 12px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: center; }
.line { display: flex; align-items: center; gap: 8px; }
.line .app-icon { font-size: 17px; }
.pressed { box-shadow: inset 0 0 0 99px var(--app-action-hover); }
.bar { width: 200px; max-width: 100%; }
.bar p { display: flex; justify-content: space-between; gap: 12px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.track { display: block; width: 100%; height: 8px; margin: 7px 0 6px; border-radius: var(--tc-radius-full); }
.rest { fill: var(--tc-fill-default); }
.fill { fill: var(--tc-accent); }
.note { color: var(--tc-text-secondary); }
.stop { color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
</style>
