<template>
  <PictureWindow title="Benefits form study" description="A research study in progress: its question, method and people, a booked session, an ease of use score, a severe finding, and a button to share it.">
    <template #status><UiPill tone="accent">In progress</UiPill></template>
    <div class="study">
      <div class="grid content-start gap-4">
        <div>
          <p class="label">What we want to learn</p>
          <p class="with-mark"><strong class="question">Why do people stop at step 3?</strong><PictureMark :number="1" /></p>
        </div>
        <div>
          <p class="label">How we’ll find out</p>
          <p class="with-mark"><strong class="font-semibold">Six interviews</strong><PictureMark :number="2" /></p>
        </div>
        <div>
          <p class="label mb-1.5">Who we’ll talk to</p>
          <p class="with-mark"><span class="people"><i v-for="n in 5" :key="n" :class="`person-${n}`" /></span><span class="text-sm text-ink-secondary">5 of 6 booked</span><PictureMark :number="3" /></p>
        </div>
      </div>
      <div class="grid content-start gap-3.5">
        <div class="box">
          <p class="with-mark"><AppIcon name="video" class="text-md" /><strong class="font-semibold">Session 2</strong><PictureMark :number="4" /></p>
          <p class="label mt-1">Wednesday, 10:00, 45 minutes</p>
        </div>
        <div class="box">
          <p class="with-mark"><AppIcon name="gauge" class="text-md" /><strong class="font-semibold">Ease of use</strong><PictureMark :number="5" /></p>
          <div class="score"><i /></div>
          <p class="label">58 out of 100</p>
        </div>
      </div>
    </div>
    <div class="box finding">
      <UiPill tone="danger">Severe</UiPill>
      <div class="min-w-0 flex-1">
        <strong class="font-semibold">People can’t find “Save for later”</strong>
        <p class="label">Seen in 4 of 5 sessions</p>
      </div>
      <PictureMark :number="6" />
    </div>
    <p class="with-mark mt-4"><UiButton size="sm" variant="primary">Share findings</UiButton><PictureMark :number="7" /></p>
  </PictureWindow>
</template>

<script setup>
import { UiButton, UiPill } from '../../ui';
import PictureMark from '../PictureMark.vue';
import PictureWindow from '../PictureWindow.vue';

/** Human-centered design's picture */
</script>

<style scoped>
.study {
  @apply grid gap-5;
}
.label {
  @apply text-sm text-ink-muted;
}
.with-mark {
  @apply flex flex-wrap items-center gap-2;
}
.question {
  @apply max-w-52 text-lg font-semibold tracking-tight text-ink-strong;
}
.box {
  @apply rounded-card border border-line p-3.5 shadow-control;
}
.finding {
  @apply flex items-center gap-3 mt-4;
}
.people {
  @apply flex pl-2;
}
.people i {
  @apply w-6 h-6 -ml-2 rounded-pill border-2 border-surface-raised;
}
.person-1 { background: var(--app-seq-blue-3); }
.person-2 { background: var(--app-seq-blue-1); }
.person-3 { background: var(--app-seq-blue-6); }
.person-4 { background: var(--app-seq-blue-4); }
.person-5 { background: var(--app-seq-blue-2); }
.score {
  @apply h-2 mt-2.5 mb-1.5 rounded-pill bg-fill-strong;
}
.score i {
  @apply block h-2 rounded-pill;
  width: 58%;
  background: var(--app-seq-blue-6);
}
@container window (min-width: 30rem) {
  .study {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
