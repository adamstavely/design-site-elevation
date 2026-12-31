<template>
  <div class="grid sm:grid-cols-2 gap-4">
    <div class="card">
      <figure class="border-b border-line bg-surface-sunken p-5">
        <div class="grid gap-2" inert>
          <div class="grid grid-cols-2 gap-2"><DashBox label="Waiting" first /><DashBox label="Days to decide" first /></div>
          <DashBox label="Map of the offices" size="lg" />
          <p v-for="comment in COMMENTS" :key="comment" class="comment"><AppIcon name="message-square" class="mt-0.5 shrink-0 text-base text-accent-text" />{{ comment }}</p>
        </div>
        <figcaption class="sr-only">A sketch with boxes for Waiting, Days to decide and a map of the offices. Maya’s comments are under it: “Is 48 a lot?” and “I know where they are.”</figcaption>
      </figure>
      <div class="px-5 py-4">
        <h3 class="text-base font-semibold text-ink-strong">Boxes and labels are enough</h3>
        <p class="text-sm text-ink-secondary">It’s quick to change, and people say what they think.</p>
      </div>
    </div>
    <div class="card p-5">
      <h3 class="mb-2.5 text-base font-semibold text-ink-strong">Show it to the person you named, and ask</h3>
      <UiBullets :items="QUESTIONS" />
      <UiLink :href="withBase('/hcd/research-methods')" arrow class="mt-3.5">Research methods</UiLink>
    </div>
  </div>
</template>

<script setup>
import { withBase } from 'vitepress';
import AppIcon from '../../../../../src/components/ui/AppIcon.vue';
import UiBullets from '../../../../../src/components/ui/UiBullets.vue';
import UiLink from '../../../../../src/components/ui/UiLink.vue';
import DashBox from './screens/DashBox.vue';

/** A quick sketch with two comments on it, beside what to ask when you show it to someone */
const COMMENTS = ['Maya: “Is 48 a lot?”', 'Maya: “I know where they are.”'];
const QUESTIONS = ['What would you do after seeing this?', 'What’s the first thing you noticed?', 'What’s missing?', 'What could go?'];
</script>

<style scoped>
.card {
  @apply min-w-0 overflow-hidden rounded-card border border-line bg-surface-raised;
}
.comment {
  @apply flex items-start gap-2 rounded-tile border border-line-strong bg-surface-raised px-3 py-2 text-sm text-ink;
}
</style>
