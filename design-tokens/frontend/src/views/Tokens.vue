<template>
  <OverviewPage
    eyebrow="Design and build"
    title="Design tokens"
    lead="The building blocks of the design system: colors, spacing, type, shadows and borders, kept consistent across every platform."
    spot="foundations/tokens"
    :find="{ title: 'Find a token from the screen', description: 'Everything you can see is set by a token. Start from the part you want to change.' }"
    :parts="parts"
    :pages="pages"
    :related="related"
    related-text="Where tokens get used."
  >
    <template #picture><TokenCard /></template>
  </OverviewPage>
</template>

<script setup>
import OverviewPage from '../components/overview/OverviewPage.vue';
import TokenCard from '../components/overview/pictures/TokenCard.vue';
import { SECTIONS } from '../data/sections.js';

// Each part of the picture, then the pages about it
const parts = [
  ['Color', 'Colors', 'Palette builder'],
  ['Type', 'Typography'],
  ['Space', 'Spacing'],
  ['Depth', 'Shadows'],
  ['Corners and edges', 'Borders'],
  ['AI states', 'AI tokens'],
  ['The tokens themselves', 'Token studio', 'Token playground', 'Style library', 'Token sync', 'Token migration'],
];

const pages = [
  { title: 'Colors', to: '/tokens/color-palettes' },
  { title: 'Typography', to: '/fonts' },
  { title: 'Spacing', to: '/tools/spacing-scale' },
  { title: 'Shadows', to: '/tools/box-shadow' },
  { title: 'Borders', to: '/tools/border-radius' },
  { title: 'AI tokens', to: '/tokens/ai-builder' },
  { title: 'Palette builder', to: '/palette-builder' },
  { title: 'Token studio', to: '/tokens/studio' },
  { title: 'Token playground', to: '/tokens/playground' },
  { title: 'Style library', to: '/tokens/library' },
  { title: 'Token sync', to: '/tokens/sync' },
  { title: 'Token migration', to: '/tokens/migration' },
];

const related = [SECTIONS.components, SECTIONS.guidelines, SECTIONS.tools, SECTIONS.gettingStarted];
</script>
