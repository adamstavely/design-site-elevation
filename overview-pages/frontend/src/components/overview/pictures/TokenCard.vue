<template>
  <PictureWindow title="Site visits" description="A card about a site visit, with its color, type, space, shadow, corners and AI label marked. Beside it, the names and values of the tokens that set them.">
    <div class="tokens">
      <div class="p-3.5">
        <div class="visit">
          <PictureMark :number="5" class="corner" />
          <p class="row"><strong class="visit-title">Site visit 12</strong><PictureMark :number="2" /></p>
          <div class="space"><PictureMark :number="3" class="space-mark" /></div>
          <p class="text-ink-secondary">Two photos are missing. Add them by Friday.</p>
          <p class="row mt-4"><UiButton size="sm" variant="primary">Add photos</UiButton><PictureMark :number="1" /></p>
          <p class="row mt-4"><AiPill><AppIcon name="sparkles" class="text-xs" />Suggested by AI</AiPill><PictureMark :number="6" /></p>
          <PictureMark :number="4" class="edge" />
        </div>
      </div>
      <div class="behind">
        <p class="behind-head">What’s behind it<PictureMark :number="7" light /></p>
        <ul class="behind-list">
          <li v-for="[name, value] in tokens" :key="name"><span class="name">{{ name }}</span><template v-if="value">: <span class="value">{{ value }}</span></template></li>
        </ul>
      </div>
    </div>
  </PictureWindow>
</template>

<script setup>
import { UiButton } from '../../ui';
import PictureMark from '../PictureMark.vue';
import PictureWindow from '../PictureWindow.vue';
import AiPill from './AiPill.vue';

/** Design tokens' picture */
const tokens = [
  ['--tc-action-primary-bg'],
  ['--tc-font-size-2xl', '20px'],
  ['--tc-space-4', '16px'],
  ['--tc-shadow-overlay'],
  ['--tc-radius-2xl', '16px'],
];
</script>

<style scoped>
.tokens {
  @apply grid items-center gap-5;
}
.row {
  @apply flex flex-wrap items-center gap-2.5;
}
.visit {
  @apply relative p-5 border border-line bg-surface-raised shadow-overlay;
  border-radius: var(--tc-radius-2xl);
}
.visit-title {
  @apply text-lg font-semibold tracking-tight text-ink-strong;
}
.corner {
  @apply absolute -left-2.5 -top-2.5;
}
.edge {
  @apply absolute right-6 -bottom-2.5;
}
.space {
  @apply relative h-4 my-1;
  background: repeating-linear-gradient(135deg, var(--tc-accent-highlight) 0 4px, var(--tc-accent-subtle) 4px 8px);
}
.space-mark {
  @apply absolute right-5 -top-0.5;
}
.behind {
  @apply overflow-hidden rounded-field bg-codeblock text-xs text-codeblock-ink;
}
.behind-head {
  @apply flex items-center justify-between py-2 pl-4 pr-2 border-b border-codeblock-line text-codeblock-muted;
}
.behind-list {
  @apply px-4 py-3.5 font-code leading-5 break-words;
}
.name {
  color: var(--app-code-tag);
}
.value {
  color: var(--app-code-string);
}
@container window (min-width: 30rem) {
  .tokens {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
