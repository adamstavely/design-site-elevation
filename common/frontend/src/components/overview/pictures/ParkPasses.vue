<template>
  <PictureWindow flush description="A web page for park passes: a gradient banner with a heading and placeholder text, a photo, a video, a card with rounded corners and a shadow, a line chart of visitors, and the page’s code.">
    <template #head>
      <AppIcon name="globe" class="text-md" /><span class="text-sm">Park passes</span>
      <span class="code"><span class="font-code text-xs">&lt;head&gt;</span><PictureMark :number="8" /></span>
    </template>
    <div class="banner">
      <PictureMark :number="1" light class="banner-mark" />
      <p class="flex items-center gap-3"><strong class="banner-title">See more parks</strong><PictureMark :number="2" light /></p>
      <p class="flex items-center gap-2.5 mt-1.5">Lorem ipsum dolor sit amet.<PictureMark :number="3" light /></p>
    </div>
    <div class="body">
      <div class="trio">
        <div class="tile photo"><AppIcon name="image" class="text-2xl" /><PictureMark :number="4" class="tile-mark" /></div>
        <div class="tile video"><AppIcon name="play" class="text-2xl" /><PictureMark :number="5" light class="tile-mark" /></div>
        <div class="pass">
          <strong class="font-semibold">Day pass</strong><p class="text-sm text-ink-muted">One car, one day</p>
          <UiButton size="sm" variant="primary" class="mt-3">Buy</UiButton><PictureMark :number="6" class="tile-mark" />
        </div>
      </div>
      <p class="flex items-center gap-3 mt-5 text-sm"><strong class="font-semibold">Visitors by month</strong><PictureMark :number="7" /></p>
      <svg class="line" viewBox="0 0 560 56" preserveAspectRatio="none" aria-hidden="true"><path d="M4 48 C80 44 120 30 190 32 S320 20 390 22 S500 10 556 6" /></svg>
    </div>
  </PictureWindow>
</template>

<script setup>
import { UiButton } from '../../ui';
import PictureMark from '../PictureMark.vue';
import PictureWindow from '../PictureWindow.vue';

/** Tools' picture */
</script>

<style scoped>
.code {
  @apply flex items-center gap-3 ml-auto;
}
.banner {
  @apply relative px-5.5 py-6 text-codeblock-ink;
  background: linear-gradient(120deg, var(--app-code-bg), light-dark(var(--app-seq-blue-6), var(--app-seq-blue-2)));
}
.banner-title {
  @apply text-xl font-semibold tracking-tight;
}
.banner-mark {
  @apply absolute right-4 top-4;
}
.body {
  @apply p-4 sm:p-5.5;
}
.trio {
  @apply grid gap-3.5;
}
.tile {
  @apply relative grid place-items-center h-32 rounded-tile;
}
.tile-mark {
  @apply absolute right-2.5 top-2.5;
}
.photo {
  background: linear-gradient(135deg, var(--app-seq-blue-1), var(--app-seq-blue-3));
}
.video {
  @apply bg-codeblock text-codeblock-ink;
}
.pass {
  @apply relative min-h-32 p-4 border border-line bg-surface-raised shadow-overlay;
  border-radius: var(--tc-radius-2xl);
}
.line {
  @apply block w-full h-14;
}
.line path {
  fill: none;
  stroke: var(--app-seq-blue-6);
  stroke-width: 3;
  vector-effect: non-scaling-stroke;
}
@container window (min-width: 30rem) {
  .trio {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
