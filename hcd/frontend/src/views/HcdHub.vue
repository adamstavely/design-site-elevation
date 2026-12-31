<template>
  <OverviewPage
    eyebrow="Research"
    title="Human-centered design"
    lead="How we design with the people who use our services: the principles and process we follow, how we run research, and the laws of UX behind good interfaces."
    spot="research/hcd-principles"
    :find="{ title: 'Find your step in a study', description: 'Every part of a study has a page behind it. Start from the part you’re working on.' }"
    :parts="parts"
    :pages="pages"
    :related="related"
    related-text="Put what you learned to work."
  >
    <template #picture><ResearchStudy /></template>
  </OverviewPage>
</template>

<script setup>
import OverviewPage from '../components/overview/OverviewPage.vue';
import ResearchStudy from '../components/overview/pictures/ResearchStudy.vue';
import { SECTIONS } from '../data/sections.js';

// Each part of the picture, then the pages about it
const parts = [
  ['The question', 'User research', 'HCD principles', 'HCD process'],
  ['The method', 'Research methods'],
  ['The people', 'Recruiting users', 'Sample size'],
  ['The session', 'Conducting interviews', 'Session replay'],
  ['The score', 'Task success and ease', 'System Usability Scale', 'NASA-TLX', 'Heuristic evaluation', 'Measuring success'],
  ['A finding', 'Research reports', 'Laws of UX'],
  ['Sharing it', 'Research repository'],
];

const pages = [
  { title: 'HCD principles', to: '/hcd/principles' },
  { title: 'HCD process', to: '/hcd/process' },
  { title: 'Laws of UX', to: '/hcd/laws-of-ux' },
  { title: 'User research', to: '/hcd/research' },
  { title: 'Research methods', to: '/hcd/research-methods' },
  { title: 'Recruiting users', to: '/hcd/recruiting-users' },
  { title: 'Conducting interviews', to: '/hcd/conducting-interviews' },
  { title: 'Research reports', to: '/hcd/research-reports' },
  { title: 'Measuring success', to: '/hcd/measuring-success' },
  { title: 'Research repository', to: '/research' },
  { title: 'Session replay', to: '/hcd/session-replay' },
  { title: 'Sample size', to: '/hcd/sample-size' },
  { title: 'Task success and ease', to: '/hcd/task-success' },
  { title: 'NASA-TLX', to: '/tools/nasa-tlx' },
  { title: 'System Usability Scale', to: '/tools/sus' },
  { title: 'Heuristic evaluation', to: '/tools/heuristic-evaluation' },
];

const related = [SECTIONS.guidelines, SECTIONS.patterns, SECTIONS.review, SECTIONS.ai];
</script>
