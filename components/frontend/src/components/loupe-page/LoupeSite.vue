<template>
  <UiGridPanel tag="figure">
    <!-- Drawn, with some of the kit's real controls, so it's inert: seen, but not focusable or announced -->
    <div class="site" inert>
      <LoupeRuler v-if="ruler" class="border-b border-line" :number="1" />
      <div class="site-page" :class="{ 'site-page-tall': ruler }">
        <div class="site-top" :class="{ lit: highlights }">DESIGN.COM</div>
        <div class="site-body">
          <div class="site-menu" :class="{ lit: highlights }"><span v-for="n in 5" :key="n" class="site-bar" :class="{ 'site-bar-short': n % 2 === 0 }" /></div>
          <div class="site-main">
            <span class="site-crumbs" :class="{ lit: highlights }">Home › Tokens › Spacing<PartPin v-if="highlights" :number="2" /></span>
            <strong class="text-lg font-semibold text-ink-strong">Spacing</strong>
            <span class="site-words"><span class="site-bar w-11/12" /><span class="site-bar" /><span class="site-bar w-2/3" /></span>
            <span class="site-cells" :class="{ 'site-cells-lit': layouts }"><span v-for="n in layouts ? 6 : 3" :key="n" class="site-cell" /></span>
            <UiPill v-if="layouts" tone="accent" class="self-start">Grid</UiPill>
          </div>
        </div>
        <div class="site-floats">
          <LoupeDetails v-if="highlights" class="site-details" :number="3" />
          <LoupePanel v-if="panel" class="site-panel" :number="4" :layouts="layouts" />
        </div>
      </div>
    </div>
    <figcaption class="sr-only">{{ description }}</figcaption>
  </UiGridPanel>
</template>

<script setup>
import PartPin from '../patterns/PartPin.vue';
import { UiGridPanel, UiPill } from '../ui';
import LoupeDetails from './LoupeDetails.vue';
import LoupePanel from './LoupePanel.vue';
import LoupeRuler from './LoupeRuler.vue';

/** A small page with Loupe on. Its parts keep one number each: 1 ruler, 2 highlight, 3 details, 4 panel. */
defineProps({
  /** What the picture shows, in words */
  description: { type: String, required: true },
  ruler: { type: Boolean, default: false },
  /** Blue boxes on the components, and one component's details */
  highlights: { type: Boolean, default: false },
  panel: { type: Boolean, default: false },
  /** The layout inspector is on, with a grid outlined */
  layouts: { type: Boolean, default: false },
});
</script>

<style scoped>
.site {
  @apply overflow-hidden rounded-card border border-line-strong bg-surface-raised text-xs text-ink shadow-overlay;
  container: site / inline-size;
}
.site-page {
  @apply relative;
}
.site-top {
  @apply px-3.5 py-2.5 border-b border-line font-semibold;
}
.site-body {
  @apply flex;
}
.site-menu {
  @apply flex flex-col gap-2.5 w-20 flex-none p-3 border-r border-line;
}
.site-main {
  @apply flex flex-col gap-2.5 flex-1 min-w-0 p-4;
}
.site-crumbs {
  @apply self-start inline-flex items-center gap-1.5 -ml-1.5 px-1.5 py-0.5 text-ink-secondary;
}
.site-words {
  @apply flex flex-col gap-1.5 w-3/5;
}
.site-bar {
  @apply block h-2 rounded-control bg-line-strong;
}
.site-bar-short {
  @apply w-2/3;
}
.site-cells {
  @apply grid grid-cols-3 gap-2 w-3/5 mt-2;
}
.site-cell {
  @apply h-9 rounded-control bg-fill;
}
.site-cells-lit {
  @apply rounded-control outline-dashed outline-2 outline-offset-4 outline-accent-text;
}
.site-cells-lit .site-cell {
  @apply bg-accent-highlight;
}
.lit {
  @apply bg-accent-subtle outline outline-2 -outline-offset-2 outline-accent;
}
/* On a narrow page the details and the panel sit under the drawing, not over it */
.site-floats {
  @apply flex flex-col items-center gap-3 p-4 border-t border-line bg-surface-sunken;
}
@container site (min-width: 38rem) {
  .site-main {
    @apply min-h-64;
  }
  .site-page-tall .site-main {
    @apply min-h-72;
  }
  .site-floats {
    @apply contents;
  }
  .site-details {
    @apply absolute left-44 top-20;
  }
  .site-panel {
    @apply absolute right-3.5 top-3.5;
  }
}
</style>
