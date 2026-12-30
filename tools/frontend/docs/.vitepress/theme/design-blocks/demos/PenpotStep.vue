<template>
  <DocDemo :label="LABELS[step]" plain>
    <div class="step">
      <div v-if="step === 'board'"><p class="name">Trip card</p><div class="board"></div></div>
      <PenpotCard v-else-if="step === 'shapes'" />
      <div v-else-if="step === 'layout'" class="layout"><PenpotCard /></div>
      <template v-else-if="step === 'component'"><PenpotCard size="small" selected /><PenpotCard size="small" /></template>
      <template v-else><PenpotCard size="small" selected /><span class="arrow"><AppIcon name="chevron-right" /></span><div class="next"><strong>Denver</strong><i></i><i class="short"></i></div></template>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import PenpotCard from './PenpotCard.vue';

/** One step of making a card in Penpot, for ::: story grid */
const LABELS = {
  board: 'An empty board named Trip card.',
  shapes: 'A card with a picture, Denver and 3 nights.',
  layout: 'The same card with a dashed line around it: its flex layout.',
  component: 'The main card, outlined, beside a copy of it.',
  link: 'An arrow from the card to the next board, Denver.',
};
defineProps({ step: { type: String, required: true, validator: (v) => ['board', 'shapes', 'layout', 'component', 'link'].includes(v) } });
</script>

<style scoped>
.step { display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 104px; }
.name { margin-bottom: 3px; font-size: 11px; line-height: 14px; color: var(--tc-accent-text); }
.board { width: 130px; height: 90px; box-sizing: border-box; border: 2px solid var(--tc-accent); background: var(--tc-surface-raised); }
.layout { border-radius: var(--app-radius-lg); outline: 2px dashed var(--tc-accent-text); outline-offset: 4px; }
.arrow { position: relative; width: 44px; height: 2px; margin: 0 -8px; background: var(--tc-accent); }
.arrow .app-icon { position: absolute; right: -5px; top: -7px; font-size: 16px; color: var(--tc-accent); }
.next { width: 84px; height: 104px; box-sizing: border-box; padding: 8px; border: 2px solid var(--tc-accent); border-radius: var(--app-radius-md); background: var(--tc-surface-raised); }
strong { font-size: 11px; font-weight: 600; color: var(--tc-text-strong); }
i { display: block; height: 7px; margin-top: 6px; border-radius: 4px; background: var(--tc-border-strong); }
.short { width: 70%; }
</style>
