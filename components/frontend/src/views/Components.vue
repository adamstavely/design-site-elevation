<template>
  <OverviewPage
    eyebrow="Design and build"
    title="Components"
    lead="Reusable UI components designed for accessibility, consistency and flexibility, with the tools to document and ship them."
    spot="foundations/components"
    :find="{ title: 'Find your way around a component', description: 'One component, and the page behind each part of it.' }"
    :parts="parts"
    :pages="pages"
    :related="related"
    related-text="What components are made from, and what you make with them."
  >
    <template #picture><ComponentSheet /></template>
  </OverviewPage>
</template>

<script setup>
import OverviewPage from '../components/overview/OverviewPage.vue';
import ComponentSheet from '../components/overview/pictures/ComponentSheet.vue';
import { SECTIONS } from '../data/sections.js';

// Each part of the picture, then the pages about it
const parts = [
  ['The component', 'Color picker'],
  ['How ready it is', 'Component status'],
  ['What depends on it', 'Dependency graph'],
  ['What it replaces', 'Deprecation manager'],
  ['Taking it with you', 'Library export'],
  ['Looking closer', 'Loupe'],
];

const pages = [
  { title: 'Color picker', to: '/components/color-picker', spot: 'foundations/component-color-picker', body: 'Pick a color from a gradient, in several formats.' },
  { title: 'Component status', to: '/components/status', spot: 'admin/component-status', body: 'Where each component is in its lifecycle.' },
  { title: 'Dependency graph', to: '/admin/dependencies', spot: 'foundations/component-dependency-graph', body: 'Which components use which, and what a change affects.' },
  { title: 'Deprecation manager', to: '/components/deprecation', spot: 'admin/deprecation-manager', body: 'Retire components and guide teams to replacements.' },
  { title: 'Library export', to: '/components/export', spot: 'foundations/components', body: 'Export as Storybook, PDF, Markdown and more.' },
  { title: 'Loupe', to: '/components/loupe', spot: 'tools/loupe-tool', body: 'Inspect design system components on any page.' },
  { title: 'Text input', to: '/components/text-input', spot: 'foundations/components', body: 'A box for a short answer, with its label and help.' },
];

const related = [
  SECTIONS.tokens,
  SECTIONS.patterns,
  SECTIONS.guidelines,
  { title: 'AI components', to: '/ai/components', body: 'The building blocks of an AI interface.', spot: 'ai/ai-components' },
];
</script>
