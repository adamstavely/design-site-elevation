<template>
  <PageShell>
    <PageAside v-if="law" :sections="sections" :related="related">
      <PageHeroPanel :eyebrow="`Laws of UX · ${law.groupName}`" :title="law.name" :lead="law.description" :spot="law.spot">
        <template #actions><span class="law-time"><AppIcon name="clock" class="text-base" />2 min read</span></template>
      </PageHeroPanel>

      <section class="law-key" aria-labelledby="law-key-title">
        <h2 id="law-key-title" class="law-key-title"><AppIcon name="lightbulb" class="text-base" />Key points</h2>
        <ul class="law-key-list"><li v-for="point in law.key" :key="point">{{ point }}</li></ul>
      </section>

      <GuideSection id="real-page" title="On a real page" :description="law.page.intro" divided>
        <UiGridPanel><LawScreen :parts="law.page.parts" :title="law.page.title" :icon="law.page.icon" /></UiGridPanel>
        <ol class="law-notes">
          <li v-for="([title, body], index) in law.page.notes" :key="title" class="law-note">
            <UiNumber size="sm">{{ index + 1 }}</UiNumber>
            <div class="min-w-0"><h3 class="law-item-title">{{ title }}</h3><p class="law-item-body">{{ body }}</p></div>
          </li>
        </ol>
      </GuideSection>

      <GuideSection id="use" title="Use it" divided>
        <ul class="law-rows">
          <li v-for="[icon, title, body] in law.use" :key="title" class="law-row">
            <UiIconTile :name="icon" />
            <div class="min-w-0"><h3 class="law-item-title">{{ title }}</h3><p class="law-item-body">{{ body }}</p></div>
          </li>
        </ul>
      </GuideSection>

      <GuideSection id="why" title="Why it happens" divided>
        <p v-for="paragraph in why" :key="paragraph[0].text" class="law-why">
          <template v-for="(piece, index) in paragraph" :key="index">{{ piece.text }}<UiCite v-if="piece.cite" :number="piece.cite" /></template>
        </p>
        <LawCurve v-if="law.curve" />
        <figure v-else class="law-picture">
          <div class="law-picture-scene"><LawScene :parts="law.scene" /></div>
          <figcaption class="law-item-body">{{ law.see }}</figcaption>
        </figure>
      </GuideSection>

      <GuideSection id="limits" :title="limits" divided>
        <div class="grid sm:grid-cols-2 gap-4">
          <UiDoDont tone="dont"><template #example><LawScreen :parts="law.dont[1]" /></template>{{ law.dont[0] }}</UiDoDont>
          <UiDoDont tone="do"><template #example><LawScreen :parts="law.do[1]" /></template>{{ law.do[0] }}</UiDoDont>
        </div>
      </GuideSection>

      <GuideSection id="components" title="In our components" divided>
        <UiTable :caption="`${law.name} in our components`" bordered>
          <thead><tr><th scope="col">Component</th><th scope="col">What to do</th></tr></thead>
          <tbody>
            <tr v-for="[name, advice] in law.components" :key="name"><th scope="row">{{ name }}</th><td>{{ advice }}</td></tr>
          </tbody>
        </UiTable>
      </GuideSection>

      <PageSources :sources="law.sources" guide />
      <PagePager class="mt-14" :previous="previous" :next="next" />
    </PageAside>

    <template v-else>
      <PageHeroPanel :back="{ to: '/hcd/laws-of-ux', label: 'Laws of UX' }" title="Law not found" />
      <UiEmptyState title="There's no law with this address" body="It may have been renamed. Every law is listed on the Laws of UX page." spot="site/laws-of-ux" class="mt-9">
        <template #actions>
          <UiButton to="/hcd/laws-of-ux" variant="primary" icon="arrow-left">All laws</UiButton>
        </template>
      </UiEmptyState>
    </template>
  </PageShell>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import LawCurve from '../components/laws/LawCurve.vue';
import LawScene from '../components/laws/LawScene.vue';
import LawScreen from '../components/laws/LawScreen.vue';
import { lawsOfUX, lawsOfUXData } from '../data/lawsOfUX.js';
import { useBreadcrumbLabel } from '../composables/useBreadcrumbLabel.js';
import { AppIcon, GuideSection, PageAside, PageHeroPanel, PagePager, PageShell, PageSources, UiButton, UiCite, UiDoDont, UiEmptyState, UiGridPanel, UiIconTile, UiNumber, UiTable } from '../components/ui';

const route = useRoute();
const law = computed(() => lawsOfUXData[route.params.id] ?? null);

const limits = computed(() => law.value?.limits ?? 'Do and don’t');
const sections = computed(() => [
  { id: 'real-page', title: 'On a real page' },
  { id: 'use', title: 'Use it' },
  { id: 'why', title: 'Why it happens' },
  { id: 'limits', title: limits.value },
  { id: 'components', title: 'In our components' },
  { id: 'sources', title: 'Sources' },
]);

const pageOf = ({ id, name }) => ({ to: `/hcd/laws-of-ux/${id}`, label: name });
const related = computed(() => [...law.value.related.map((id) => pageOf(lawsOfUXData[id])), { to: '/hcd/laws-of-ux', label: 'All 30 laws' }]);

// "Hick measured it. [1]" becomes text and the source it cites. The collection that names the law is always the last source
const why = computed(() =>
  [...law.value.why, `${law.value.name} is one of the thirty in Jon Yablonski’s collection. [${law.value.sources.length}]`].map((paragraph) =>
    [...paragraph.matchAll(/([^[]+)(?:\[(\d+)\])?/g)].map(([, text, cite]) => ({ text: cite ? text.trimEnd() : text, cite: Number(cite) || 0 })),
  ),
);

// The law before and after this one, so people can read on
const at = computed(() => lawsOfUX.findIndex((l) => l.id === law.value?.id));
const neighbour = (step) => (lawsOfUX[at.value + step] ? pageOf(lawsOfUX[at.value + step]) : null);
const previous = computed(() => neighbour(-1) ?? { to: '/hcd/laws-of-ux', label: 'All 30 laws' });
const next = computed(() => neighbour(1) ?? { to: '/hcd/laws-of-ux', label: 'All 30 laws' });

useBreadcrumbLabel(
  () => route.path,
  () => law.value?.name,
);
</script>

<style scoped>
.law-time {
  @apply inline-flex items-center gap-1.5 text-sm text-ink-secondary;
}
.law-key {
  @apply mt-7 rounded-card border border-line bg-surface-raised p-5;
}
.law-key-title {
  @apply flex items-center gap-2 mb-2 text-md font-semibold text-ink-strong;
}
.law-key-list {
  @apply flex flex-col gap-1.5 pl-4 list-disc text-base text-ink-strong marker:text-accent;
}
.law-notes {
  @apply mt-3 grid sm:grid-cols-2 overflow-hidden rounded-card border border-line bg-surface-raised;
}
/* Hairlines between notes: each draws its own top and left ones, and the outer ones sit under the card's edge */
.law-note {
  @apply flex items-start gap-3 -mt-px -ml-px border-t border-l border-line px-5 py-4;
}
/* A last note on its own takes the whole row */
.law-note:last-child:nth-child(odd) {
  @apply sm:col-span-2;
}
.law-rows {
  @apply rounded-card border border-line bg-surface-raised divide-y divide-line;
}
.law-row {
  @apply flex items-center gap-4 px-5 py-3.5;
}
.law-item-title {
  @apply text-base font-semibold text-ink-strong;
}
.law-item-body {
  @apply text-sm text-ink-secondary;
}
.law-why {
  @apply mb-4 text-md leading-relaxed text-ink-secondary;
}
.law-picture {
  @apply overflow-hidden rounded-card border border-line bg-surface-raised;
}
.law-picture-scene {
  @apply h-56 bg-surface-sunken p-4;
}
.law-picture figcaption {
  @apply border-t border-line px-5 py-3;
}
</style>
