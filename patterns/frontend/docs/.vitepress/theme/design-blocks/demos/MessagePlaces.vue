<template>
  <DocDemo label="A page with a message in each place. A yellow banner across the top: 3 invoices are overdue. A box in front of the page: Keyboard shortcuts. A toast in the bottom left corner: Your changes are saved.">
    <div class="app">
      <p class="bar"><strong>City permits</strong><AppIcon name="bell" /></p>
      <p class="banner"><AppIcon name="triangle-alert" /><span>3 invoices are overdue <DocPin n="1" /></span><strong>Review</strong></p>
      <div class="page"><div class="text"><i class="short"></i><i></i><i></i><i></i></div><DialogBox class="front" title="Keyboard shortcuts" text="Press ? at any time to see this list." confirm="Close"><DocPin n="2" /></DialogBox><ToastBox class="corner" text="Your changes are saved"><DocPin n="3" /></ToastBox></div>
    </div>
  </DocDemo>
</template>

<script setup>
import DialogBox from './DialogBox.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import ToastBox from './ToastBox.vue';
</script>

<style scoped>
.app { max-width: 620px; margin: 0 auto; overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 13px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.bar { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; color: var(--tc-text-secondary); }
.app .app-icon { font-size: 16px; }
.banner { display: flex; align-items: center; gap: 9px; padding: 9px 14px; border-block: 1px solid var(--tc-status-warning-border); background: var(--tc-status-warning-bg); }
.banner > .app-icon { color: var(--tc-status-warning-fg); }
.banner > span { flex: 1; }
.banner strong { text-decoration: underline; text-underline-offset: 3px; }
.page { display: grid; grid-template: auto 1fr / minmax(0, 1fr) 280px; gap: 18px; min-height: 270px; box-sizing: border-box; padding: 18px; background: var(--tc-surface-sunken); }
.text { display: grid; align-content: start; gap: 9px; }
.front { justify-self: end; }
.corner { grid-column: 1 / -1; align-self: end; max-width: 270px; }
i { display: block; height: 6px; border-radius: 3px; background: var(--tc-border-strong); }
.short { width: 60%; height: 10px; }
@media (max-width: 767px) { .page { grid-template: none / minmax(0, 1fr); } .front { justify-self: start; } }
</style>
