<template>
  <!-- An experience pattern: its guidance document under its own hero -->
  <GuidanceDocPage
    v-if="experiencePattern"
    :key="experiencePattern.slug"
    eyebrow="Patterns"
    :title="experiencePattern.title"
    :lead="experiencePattern.lead"
    :spot="experiencePattern.spot"
    :doc-path="`/patterns/${experiencePattern.slug}`"
  />

  <PageShell v-else-if="slug">
    <PageHero :back="{ to: '/patterns', label: 'Patterns' }" title="Pattern not found" size="tool" />
    <PageSection>
      <UiEmptyState spot="site/not-found" title="There's no pattern at this address" :body="`Nothing is published at ${route.path}. It may have moved; the patterns page lists everything there is.`">
        <template #actions>
          <UiButton variant="primary" to="/patterns" trailing-icon="arrow-right">Browse patterns</UiButton>
        </template>
      </UiEmptyState>
    </PageSection>
  </PageShell>

  <OverviewPage
    v-else
    eyebrow="Design and build"
    title="Patterns"
    lead="Proven solutions to common interface problems: written guidance, decision aids and code you can copy."
    spot="foundations/patterns"
    :find="{ title: 'Find a pattern from the screen', description: 'Most screens are made of the same few problems. Start from the one in front of you.' }"
    :parts="parts"
    :pages="pages"
    :related="related"
    related-text="What patterns are built from, and the rules behind them."
  >
    <template #picture><PermitsApp /></template>
    <template #more>
      <PageSection title="Patterns library" description="Patterns the team maintains, with their status. The AI assistant draws on these too." class="overview-section">
        <template #actions>
          <UiButton icon="list-checks" to="/patterns/status">Status of every pattern</UiButton>
        </template>

        <UiLoading v-if="loadingPatterns && !patterns.length" label="Loading the patterns library…" variant="cards" />

        <UiCallout v-else-if="patternsError" tone="danger" title="The patterns library couldn't be loaded" role="alert">
          {{ apiErrorMessage(patternsError) }}
          <template #actions>
            <UiButton size="sm" icon="refresh-cw" @click="loadPatterns">Try again</UiButton>
          </template>
        </UiCallout>

        <div v-else-if="patterns.length" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <UiCard v-for="pattern in patterns" :key="pattern.id" :to="patternPage(pattern.name)" :title="pattern.name" compact>
            {{ pattern.description }}
            <template #footer>
              <div class="flex flex-wrap gap-2">
                <UiPill :tone="pattern.category === 'anti-pattern' ? 'warning' : 'neutral'">{{ categoryLabel(pattern.category) }}</UiPill>
                <UiPill :tone="statusTone(pattern.status)">{{ statusLabel(pattern.status) }}</UiPill>
              </div>
            </template>
          </UiCard>
        </div>

        <UiEmptyState v-else title="The patterns library is empty" body="Patterns added to the library appear here with their status." />
      </PageSection>
    </template>
  </OverviewPage>
</template>

<script setup>
import { computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import GuidanceDocPage from '../components/GuidanceDocPage.vue';
import OverviewPage from '../components/overview/OverviewPage.vue';
import PermitsApp from '../components/overview/pictures/PermitsApp.vue';
import { PageHero, PageSection, PageShell, UiButton, UiCallout, UiCard, UiPill, UiEmptyState, UiLoading } from '../components/ui';
import { categoryLabel, patternPage, statusLabel, statusTone, useComponentPatternStatus } from '../composables/useComponentPatternStatus.js';
import { EXPERIENCE_PATTERNS, PATTERN_GUIDES, experiencePatternForSlug, guideForSlug } from '../data/patternGuides.js';
import { patternSnippets, snippetForSlug } from '../data/patternSnippets.js';
import { SECTIONS } from '../data/sections.js';
import { apiErrorMessage } from '../services/api.js';

/**
 * /patterns: the section's overview, with the live patterns library
 * (GET /patterns-library/patterns) with each pattern's status.
 * /patterns/<slug> and /guidelines/patterns/<slug> (the catch-alls): an
 * experience pattern's guidance document, or "not found".
 */
const route = useRoute();
const router = useRouter();

const slug = computed(() => route.path.replace(/^\/(guidelines\/)?patterns\/?/, '').replace(/\/+$/, ''));
const experiencePattern = computed(() => experiencePatternForSlug(slug.value));

// /guidelines/patterns/<slug> for a pattern with a page of its own goes to that page
watch(
  slug,
  (value) => {
    if (value && (guideForSlug(value) || snippetForSlug(value))) router.replace(`/patterns/${value}`);
  },
  { immediate: true },
);

const { patterns, loadingPatterns, patternsError, loadPatterns } = useComponentPatternStatus();

// Each part of the picture, then the pages about it
const parts = [
  ['Moving around', 'Navigation patterns', 'Responsive navigation'],
  ['Page layout', 'Layout patterns'],
  ['Records', 'Data display patterns', 'Search and filtering', 'Sortable data table', 'Delete and undo'],
  ['Filling things in', 'Form patterns', 'File upload', 'Form validation', 'Login form'],
  ['Nothing here, or a problem', 'Empty and loading states', 'Error handling'],
  ['Telling people', 'Feedback patterns', 'Notification patterns', 'Toast notification', 'Accessible modal'],
  ['Something new', 'Introducing new features'],
  ['Working with AI', 'AI thinking states', 'AI timeouts and disengagement', 'Agent-oriented onboarding', 'Multi-agent orchestration'],
];

const pages = [...PATTERN_GUIDES, ...patternSnippets.map((snippet) => ({ title: snippet.title, to: `/patterns/${snippet.slug}` })), ...EXPERIENCE_PATTERNS];

const related = [SECTIONS.components, SECTIONS.guidelines, SECTIONS.ai, SECTIONS.dataViz];

watch(
  slug,
  (value) => {
    if (!value && !patterns.value.length) loadPatterns();
  },
  { immediate: true },
);
</script>
