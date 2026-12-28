<template>
  <section class="home-hero hero-look">
    <div class="home-wash home-wash-down" aria-hidden="true"><div class="home-grid"></div></div>
    <div class="home-wrap home-hero-columns">
      <div class="home-hero-text">
        <p class="text-hero-note font-medium tracking-wide text-accent-text">The Agency's design system</p>
        <h1 class="home-hero-title"><span class="block">{{ lines[0] }}</span> <span class="block">{{ lines[1] }}</span></h1>
        <p class="home-hero-lead">Guidelines, components, tokens, patterns and assets for building digital experiences that look, work and feel like one Agency.</p>
        <div class="home-hero-actions">
          <UiButton variant="primary" to="/getting-started" trailing-icon="arrow-right">Get started</UiButton>
          <UiButton icon="blocks" to="/components">Browse components</UiButton>
        </div>
      </div>
      <HeroCompass class="home-hero-art" />
    </div>
  </section>
</template>

<script setup>
import { watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import { UiButton } from '../ui';
import { setPageTitle } from '../../utils/pageTitle.js';
import HeroCompass from './HeroCompass.vue';

/** The top of the homepage: the headline on graph paper, beside the compass animation */
const lines = ['Unifying the mission,', 'by design.'];

// Same as PageHero, which this replaces on the homepage: the headline is the document title
const route = useRoute();
watchEffect(() => setPageTitle(lines.join(' '), route?.path));
</script>

<style scoped>
.home-hero {
  @apply relative;
}
.home-hero-columns {
  @apply grid items-center gap-x-10 gap-y-5 pt-9 pb-6;
}
@media (min-width: 768px) {
  .home-hero-columns {
    grid-template-columns: auto minmax(0, 1fr); /* the headline takes the width it needs */
  }
}
.home-hero-text {
  @apply min-w-0;
}
.home-hero-title {
  @apply mt-4 mb-5 font-semibold tracking-hero leading-none text-ink-strong;
  font-size: clamp(2.25rem, 5.28vw, 3.75rem); /* two lines at every size */
}
.home-hero-lead {
  @apply text-hero-lead leading-relaxed text-ink-secondary;
  max-width: 25rem;
}
/* The app's standard buttons, at their own size and font: the hero around them is drawn at 90% */
.home-hero-actions {
  @apply flex flex-wrap gap-2 mt-7 font-ui;
  zoom: 1.1111;
}
.home-hero-art {
  @apply justify-self-center;
}
</style>
