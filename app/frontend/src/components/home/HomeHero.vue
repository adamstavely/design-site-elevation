<template>
  <section class="home-hero">
    <div class="home-wash home-wash-down" aria-hidden="true"><div class="home-grid"></div></div>
    <div class="home-wrap home-hero-columns">
      <div class="home-hero-text">
        <p class="text-sm font-medium tracking-wide text-accent-text">The Agency's design system</p>
        <h1 class="home-hero-title">{{ title }}</h1>
        <p class="home-hero-lead">Guidelines, components, tokens, patterns and assets for building digital experiences that look, work and feel like one Agency.</p>
        <div class="flex flex-wrap gap-2 mt-8">
          <UiButton variant="primary" to="/getting-started" trailing-icon="arrow-right">Get started</UiButton>
          <UiButton to="/components">Browse components</UiButton>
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
const title = 'Unifying the mission, by design.';

// Same as PageHero, which this replaces on the homepage: the headline is the document title
const route = useRoute();
watchEffect(() => setPageTitle(title, route?.path));
</script>

<style scoped>
.home-hero {
  @apply relative;
}
.home-hero-columns {
  @apply grid md:grid-cols-2 items-center gap-x-10 gap-y-5 pt-9 pb-6;
}
.home-hero-text {
  @apply min-w-0;
  max-width: 25rem; /* keeps the headline on three lines */
}
.home-hero-title {
  @apply mt-4 mb-5 text-4xl md:text-6xl font-semibold tracking-tight leading-none text-ink-strong;
  text-wrap: balance;
}
.home-hero-lead {
  @apply text-lg leading-relaxed text-ink-secondary;
}
.home-hero-art {
  @apply justify-self-center;
}
</style>
