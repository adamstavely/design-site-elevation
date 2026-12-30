<template>
  <PictureWindow description="A chat with an AI travel helper. Someone asks for a train to Boston. It checks three trains and the travel rules, answers with a source, offers a train to book and an undo button, remembers a seat preference, and labels its work as made with AI.">
    <template #head>
      <AppIcon name="sparkles" class="text-md" /><strong class="font-semibold">Travel helper</strong><UiPill>Assistant</UiPill><PictureMark :number="1" />
    </template>
    <div class="grid gap-3.5">
      <p class="row justify-end"><PictureMark :number="2" /><span class="bubble asked">Book me a train to Boston for Tuesday’s site visit.</span></p>
      <p class="row text-sm text-ink-muted"><AppIcon name="loader-circle" class="text-md" />Checked three trains and the travel rules<PictureMark :number="3" /></p>
      <p class="row"><span class="bubble">The 8:05 gets you there an hour early. It’s within the daily rate<sup class="cite">1</sup>.</span><PictureMark :number="4" /></p>
      <div class="row">
        <div class="train">
          <UiIconTile name="calendar-check" />
          <div class="min-w-0 flex-1"><strong class="font-semibold">8:05 to Boston</strong><p class="text-sm text-ink-muted">Tuesday, one seat</p></div>
          <UiButton size="sm" variant="primary">Book it</UiButton>
        </div>
        <PictureMark :number="5" />
      </div>
      <p class="row text-sm"><UiButton size="sm">Undo</UiButton><span class="text-ink-muted">Nothing is paid until you say so.</span><PictureMark :number="6" /></p>
      <div class="memory">
        <p class="row"><AppIcon name="brain" class="text-md" /><span class="text-ink-secondary">Remembered: you like an aisle seat</span><PictureMark :number="7" /></p>
        <p class="row ml-auto"><AiPill>Made with AI</AiPill><PictureMark :number="8" /></p>
      </div>
    </div>
  </PictureWindow>
</template>

<script setup>
import { UiButton, UiIconTile, UiPill } from '../../ui';
import PictureMark from '../PictureMark.vue';
import PictureWindow from '../PictureWindow.vue';
import AiPill from './AiPill.vue';

/** Artificial intelligence's picture */
</script>

<style scoped>
.row {
  @apply flex items-center gap-3;
}
.bubble {
  @apply max-w-72 px-3.5 py-3 rounded-card border border-line text-sm leading-5;
}
.asked {
  @apply border-transparent bg-accent-subtle;
}
.cite {
  @apply ml-0.5 text-2xs font-semibold text-link;
}
.train {
  @apply flex flex-wrap items-center gap-3 flex-1 max-w-sm p-3.5 rounded-card border border-line shadow-control;
}
.memory {
  @apply flex flex-wrap items-center gap-3 pt-3.5 border-t border-line text-sm;
}
</style>
