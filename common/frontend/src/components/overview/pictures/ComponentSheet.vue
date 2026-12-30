<template>
  <PictureWindow title="Color picker" description="A component’s page: a color picker being inspected, marked stable, with an Export button, the three tools that use it, and a note that it replaces the old swatch input.">
    <template #status>
      <UiPill tone="success">Stable</UiPill><PictureMark :number="2" />
      <span class="export"><UiButton size="sm">Export</UiButton><PictureMark :number="5" /></span>
    </template>
    <div class="sheet">
      <div>
        <div class="picker">
          <div class="shade" />
          <div class="hue" />
          <p class="row mt-3"><span class="chosen" /><span class="font-code text-xs">{{ color }}</span><PictureMark :number="1" /></p>
        </div>
        <p class="row mt-4 text-sm text-ink-muted"><UiPill tone="accent"><AppIcon name="scan-search" class="text-xs" />268 × 214</UiPill>Inspecting<PictureMark :number="6" /></p>
      </div>
      <div class="grid content-start gap-4">
        <div>
          <p class="mb-1.5 text-sm text-ink-muted">Used by</p>
          <ul class="grid gap-2">
            <li v-for="(tool, index) in ['Palette builder', 'Gradient generator', 'Box shadow generator']" :key="tool" class="user">
              <AppIcon name="package" class="text-md" /><span class="flex-1">{{ tool }}</span><PictureMark v-if="!index" :number="3" />
            </li>
          </ul>
        </div>
        <div class="retiring">
          <AppIcon name="triangle-alert" class="text-md text-warning" />
          <div class="flex-1"><strong class="font-semibold">The old swatch input is retiring</strong><p class="text-sm text-ink-secondary">Use this instead.</p></div>
          <PictureMark :number="4" />
        </div>
      </div>
    </div>
  </PictureWindow>
</template>

<script setup>
import { UiButton, UiPill } from '../../ui';
import PictureMark from '../PictureMark.vue';
import PictureWindow from '../PictureWindow.vue';

/** Components' picture */
const color = '#2F5EA8';
</script>

<style scoped>
.sheet {
  @apply grid gap-6;
}
.export {
  @apply flex items-center gap-3 ml-auto;
}
.row {
  @apply flex flex-wrap items-center gap-2;
}
.picker {
  @apply p-3.5 rounded-card border border-line outline-dashed outline-2 outline-offset-4 outline-focus;
}
.shade {
  @apply h-28 rounded-field;
  background: linear-gradient(to top, black, transparent), linear-gradient(to right, white, light-dark(var(--app-seq-blue-6), var(--app-seq-blue-3)));
}
.hue {
  @apply h-3 mt-3 rounded-pill;
  background: linear-gradient(to right, red, yellow, lime, cyan, blue, magenta, red);
}
.chosen {
  @apply w-7 h-7 rounded-control;
  background: light-dark(var(--app-seq-blue-6), var(--app-seq-blue-3));
}
.user {
  @apply flex items-center gap-2 min-h-10 px-3 py-2 rounded-field border border-line;
}
.retiring {
  @apply flex items-start gap-3 p-3 rounded-tile border border-warning-border bg-warning-bg;
}
@container window (min-width: 30rem) {
  .sheet {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
