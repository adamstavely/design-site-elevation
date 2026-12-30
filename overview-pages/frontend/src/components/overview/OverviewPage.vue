<template>
  <PageShell :doc-link="docLink" @update:doc-link="emit('update:docLink', $event)">
    <div class="overview">
      <PageHeroPanel :eyebrow="eyebrow" :title="title" :lead="lead" :spot="spot">
        <template v-if="$slots.actions" #actions><slot name="actions" /></template>
      </PageHeroPanel>

      <PageSection :title="find.title" :description="find.description" class="overview-section">
        <div class="find">
          <slot name="picture" />
          <OverviewParts :parts="linkedParts" class="find-parts" />
        </div>
      </PageSection>

      <PageSection :title="pagesTitle || (few ? 'Every page' : 'Every page, A to Z')" class="overview-section">
        <ul v-if="few" class="cards">
          <li v-for="page in pages" :key="page.title"><OverviewCard :page="page" /></li>
        </ul>
        <OverviewIndex v-else :pages="pages" />
      </PageSection>

      <slot name="more" />

      <PageSection title="Beyond these pages" :description="relatedText" class="overview-section">
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <UiCard v-for="page in related" :key="page.to" :to="page.to" :title="page.title" :spot="page.spot" compact>{{ page.body }}</UiCard>
        </div>
      </PageSection>
    </div>
  </PageShell>
</template>

<script setup>
import { computed } from 'vue';
import { PageHeroPanel, PageSection, PageShell, UiCard } from '../ui';
import OverviewCard from './OverviewCard.vue';
import OverviewIndex from './OverviewIndex.vue';
import OverviewParts from './OverviewParts.vue';

/**
 * A section's overview page. Top to bottom: the hero, a picture of the
 * section's own subject with a numbered list of its pages, every page, anything
 * only this section has (`more`; give its PageSection class="overview-section")
 * and related sections.
 */
const props = defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  lead: { type: String, required: true },
  spot: { type: String, required: true },
  /** { title, description } above the picture */
  find: { type: Object, required: true },
  /** The picture's numbered parts, in order: [title, page titles…]. For a part with no page of its own: { title, text } */
  parts: { type: Array, required: true },
  /** Every page in the section: { title, to }. With six or fewer, cards that also need { body, spot } */
  pages: { type: Array, required: true },
  pagesTitle: { type: String, default: '' },
  related: { type: Array, required: true },
  relatedText: { type: String, required: true },
  /** As PageShell's */
  docLink: { type: String, default: undefined },
});
const emit = defineEmits(['update:docLink']);

const few = computed(() => props.pages.length <= 6);

const pageNamed = (title) => {
  const page = props.pages.find((p) => p.title === title);
  if (!page) throw new Error(`OverviewPage: "${title}" is in the picture's list but not in the section's pages`);
  return page;
};
const linkedParts = computed(() => props.parts.map((part) => (Array.isArray(part) ? { title: part[0], pages: part.slice(1).map(pageNamed) } : part)));
</script>

<style scoped>
/* Measured by its own width, since the docs drawer takes some of the screen's */
.overview {
  container: overview / inline-size;
}
/* Sections sit closer than PageSection's own spacing, with no lines between them */
.overview :deep(.overview-section) {
  @apply mt-14 py-0;
}
.overview > .hero-panel + .overview-section {
  @apply mt-12;
}
.overview :deep(.page-section-head) {
  @apply mb-5;
}
.find {
  @apply grid items-start gap-6;
}
.cards {
  @apply grid sm:grid-cols-2 lg:grid-cols-3 gap-4;
}
@container overview (min-width: 54rem) {
  .find {
    @apply gap-8;
    grid-template-columns: minmax(0, 1fr) 20.625rem;
  }
  /* The first number lines up with the top of the picture */
  .find-parts {
    @apply -mt-2.5;
  }
}
</style>
