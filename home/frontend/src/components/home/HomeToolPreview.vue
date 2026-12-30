<template>
  <!-- Samples, not live results: decorative, so hidden from assistive technology -->
  <div class="preview home-paper" aria-hidden="true">
    <div v-if="kind === 'contrast'" class="flex items-center gap-5">
      <span class="tile">Aa</span>
      <span>
        <b class="figure mb-1.5">6.39:1</b>
        <span class="flex gap-1.5"><UiPill tone="success">AA</UiPill><UiPill>AAA</UiPill></span>
      </span>
    </div>

    <div v-else-if="kind === 'apca'" class="grid gap-2.5">
      <b class="figure">Lc 81</b>
      <span class="track"><span class="track-fill"></span></span>
      <span class="ticks"><span>45</span><span>60</span><span>75</span><span>90</span></span>
    </div>

    <div v-else-if="kind === 'ramp'" class="ramp"><span v-for="step in 9" :key="step"></span></div>

    <div v-else-if="kind === 'type'" class="type"><span v-for="step in 6" :key="step">Aa</span></div>

    <div v-else-if="kind === 'chart'" class="chart"><span v-for="bar in 6" :key="bar"></span></div>

    <div v-else-if="kind === 'gradient'" class="gradient"></div>
  </div>
</template>

<script setup>
import { UiPill } from '../ui';

/** A small sample of what a tool makes, for its card on the homepage */
defineProps({
  kind: { type: String, required: true, validator: (v) => ['contrast', 'apca', 'ramp', 'type', 'chart', 'gradient'].includes(v) },
});
</script>

<style scoped>
.preview {
  @apply grid items-center px-6 border-b;
  height: 9.375rem;
  border-color: var(--home-edge);
}
.figure {
  @apply block text-xl font-semibold tracking-tight text-ink-strong;
}
.tile {
  @apply grid place-items-center w-24 h-24 rounded-card text-2xl font-semibold;
  background: var(--home-ramp-6);
  color: var(--home-on-ramp);
}

/* APCA: 81 on a scale to 106 */
.track {
  @apply block h-3 rounded-pill overflow-hidden;
  background: var(--home-track);
}
.track-fill {
  @apply block h-full rounded-pill;
  background: var(--home-ink);
  width: 76.4%;
}
.ticks {
  @apply relative h-3.5 text-xs text-ink-muted;
}
.ticks span {
  @apply absolute -translate-x-1/2;
}
.ticks span:nth-child(1) {
  left: 42.5%;
}
.ticks span:nth-child(2) {
  left: 56.6%;
}
.ticks span:nth-child(3) {
  left: 70.8%;
}
.ticks span:nth-child(4) {
  left: 84.9%;
}

.ramp {
  @apply flex h-20 rounded-tile overflow-hidden;
  box-shadow: 0 0 0 1px var(--home-edge);
}
.ramp span {
  @apply flex-1;
}
.ramp span:nth-child(1) {
  background: var(--home-ramp-1);
}
.ramp span:nth-child(2) {
  background: var(--home-ramp-2);
}
.ramp span:nth-child(3) {
  background: var(--home-ramp-3);
}
.ramp span:nth-child(4) {
  background: var(--home-ramp-4);
}
.ramp span:nth-child(5) {
  background: var(--home-ramp-5);
}
.ramp span:nth-child(6) {
  background: var(--home-ramp-6);
}
.ramp span:nth-child(7) {
  background: var(--home-ramp-7);
}
.ramp span:nth-child(8) {
  background: var(--home-ramp-8);
}
.ramp span:nth-child(9) {
  background: var(--home-ramp-9);
}

.type {
  @apply flex items-baseline justify-between font-semibold tracking-tight;
  color: var(--home-ink);
}
.type span:nth-child(1) {
  font-size: 0.875rem;
}
.type span:nth-child(2) {
  font-size: 1.125rem;
}
.type span:nth-child(3) {
  font-size: 1.375rem;
}
.type span:nth-child(4) {
  font-size: 1.75rem;
}
.type span:nth-child(5) {
  font-size: 2.1875rem;
}
.type span:nth-child(6) {
  font-size: 2.75rem;
}

.chart {
  @apply flex items-end gap-3 border-b border-line;
  height: 6.25rem;
}
.chart span {
  @apply flex-1 rounded-t-md;
  background: var(--home-bar);
}
.chart span:nth-child(1) {
  height: 38%;
}
.chart span:nth-child(2) {
  height: 62%;
}
.chart span:nth-child(3) {
  height: 48%;
}
.chart span:nth-child(4) {
  height: 84%;
}
.chart span:nth-child(5) {
  height: 70%;
}
.chart span:nth-child(6) {
  background: var(--home-ink);
  height: 96%;
}

.gradient {
  @apply h-20 rounded-card;
  background: linear-gradient(100deg, var(--home-ramp-2), var(--home-ramp-4) 40%, var(--home-ramp-6) 75%, var(--home-ramp-8));
}
</style>
