<template>
  <PictureWindow description="A web page for an Office of Trade, with a seal, a large heading, an icon, the flag of France, a photo, a compass illustration and two partner logos.">
    <template #head>
      <span class="seal"><AppIcon name="star" class="text-sm" /></span><strong class="font-semibold">Office of Trade</strong><PictureMark :number="1" />
    </template>
    <div class="trade">
      <div>
        <p class="row"><strong class="headline">Trade across the border</strong><PictureMark :number="2" /></p>
        <p class="mt-2 text-ink-secondary">What to bring, what it costs and who to call.</p>
        <p class="row mt-4"><AppIcon name="file-text" class="text-lg" />Papers you need<PictureMark :number="3" /></p>
        <p class="row mt-3">
          <svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><path d="M0 0h10v20H0z" fill="navy" /><path d="M10 0h10v20H10z" fill="white" /><path d="M20 0h10v20H20z" fill="crimson" /></svg>
          Trading with France<PictureMark :number="4" />
        </p>
      </div>
      <div class="photo"><AppIcon name="image" class="text-2xl" /><PictureMark :number="5" class="photo-mark" /></div>
    </div>
    <div class="pair">
      <p class="box"><SpotArt name="site/compass-rose" size="sm" /><strong class="box-title">Plan your route</strong><PictureMark :number="6" /></p>
      <p class="box"><UiIconTile name="shapes" /><UiIconTile name="puzzle" /><strong class="box-title">Partners</strong><PictureMark :number="7" /></p>
    </div>
  </PictureWindow>
</template>

<script setup>
import { SpotArt, UiIconTile } from '../../ui';
import PictureMark from '../PictureMark.vue';
import PictureWindow from '../PictureWindow.vue';

/** Design assets' picture */
</script>

<style scoped>
.seal {
  @apply grid place-items-center w-8 h-8 rounded-pill border-2;
  border-color: var(--app-seq-blue-6);
  color: var(--app-seq-blue-6);
}
.trade {
  @apply grid gap-6;
}
.row {
  @apply flex items-center gap-3;
}
.headline {
  @apply max-w-52 text-xl font-semibold tracking-tight text-ink-strong;
}
.flag {
  @apply w-8 border border-line-strong rounded-mark;
}
.photo {
  @apply relative grid place-items-center h-44 rounded-card;
  background: linear-gradient(135deg, var(--app-seq-blue-1), var(--app-seq-blue-3));
}
.photo-mark {
  @apply absolute right-3 top-3;
}
.pair {
  @apply grid gap-4 mt-5;
}
.box {
  @apply flex items-center gap-3 p-3 rounded-card border border-line shadow-control;
}
.box-title {
  @apply flex-1 font-semibold;
}
@container window (min-width: 30rem) {
  .trade {
    grid-template-columns: minmax(0, 1fr) 40%;
  }
  .pair {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
