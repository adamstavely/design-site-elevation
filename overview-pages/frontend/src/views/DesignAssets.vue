<template>
  <OverviewPage
    eyebrow="Design and build"
    title="Design assets"
    lead="Icons, fonts, flags, seals, photos, illustrations and logos, kept in one place and ready to use across your projects."
    spot="foundations/design-assets"
    :find="{ title: 'Find an asset from the page', description: 'Start from what you need to put on the page.' }"
    :parts="parts"
    :pages="pages"
    :related="related"
    related-text="How to use what you pick."
  >
    <template #picture><TradePage /></template>
  </OverviewPage>
</template>

<script setup>
import OverviewPage from '../components/overview/OverviewPage.vue';
import TradePage from '../components/overview/pictures/TradePage.vue';
import { SECTIONS } from '../data/sections.js';

// Each part of the picture, then the pages about it
const parts = [
  ['Official marks', 'USG seals', 'Internal seals'],
  ['Typefaces', 'Font library'],
  ['Icons', 'Icons'],
  ['Flags', 'Country flags'],
  ['Photos', 'Stock photos'],
  ['Drawings and motion', 'Illustrations', 'Interactives'],
  ['Logos', 'Capability logos', 'Company logos'],
];

const pages = [
  { title: 'Icons', to: '/design-assets/icons' },
  { title: 'Font library', to: '/design-assets/font-library' },
  { title: 'Country flags', to: '/design-assets/country-flags' },
  { title: 'USG seals', to: '/design-assets/usg-seals' },
  { title: 'Internal seals', to: '/design-assets/internal-seals' },
  { title: 'Interactives', to: '/design-assets/interactives' },
  { title: 'Stock photos', to: '/design-assets/stock-photos' },
  { title: 'Illustrations', to: '/design-assets/illustrations' },
  { title: 'Capability logos', to: '/design-assets/capability-logos' },
  { title: 'Company logos', to: '/design-assets/company-logos' },
];

const related = [
  { title: 'Iconography', to: '/guidelines/iconography', body: 'Which icon to use, and when.', spot: 'guidelines/iconography' },
  { title: 'Typography', to: '/guidelines/typography', body: 'One typeface, eight sizes.', spot: 'foundations/typography' },
  { title: 'Text in graphics', to: '/guidelines/text-graphics', body: 'Real text, not pictures of it.', spot: 'guidelines/text-graphics' },
  SECTIONS.tools,
];
</script>
