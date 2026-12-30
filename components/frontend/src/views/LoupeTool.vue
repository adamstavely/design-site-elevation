<template>
  <PageShell>
    <PageAside :sections="SECTIONS" :related="RELATED">
      <PageHeroPanel eyebrow="Component tool" title="Loupe" lead="Point at any part of a page, and see what it’s made of." spot="tools/loupe-tool">
        <template #actions><PageReadingTime :minutes="3" /></template>
      </PageHeroPanel>

      <PageKeyPoints :points="KEY_POINTS" />

      <GuideSection id="turn-it-on" title="Turn it on" description="Works on every page of this site. Try it on this one." divided>
        <dl class="keys">
          <div class="keys-system"><dt>Windows</dt><dd><UiKeys :keys="['Ctrl', 'Shift', 'L']" /></dd></div>
          <div class="keys-system"><dt>Mac</dt><dd><UiKeys :keys="['Cmd', 'Shift', 'L']" /></dd></div>
        </dl>
        <p class="mt-3 text-ink-secondary">Press it again to turn Loupe off, or press <UiKeys :keys="['Esc']" /></p>
      </GuideSection>

      <GuideSection id="anatomy" title="Anatomy of Loupe" description="Four parts. The numbers are the same all the way down the page." divided>
        <LoupeSite
          ruler
          highlights
          panel
          description="A page with Loupe on. A ruler runs along the top. The top bar, the menu and the breadcrumbs each have a blue box. The details for Breadcrumbs are open beside them, and Loupe’s panel is in the top right corner."
        />
        <AnatomyNotes :notes="PARTS" />
      </GuideSection>

      <GuideSection id="what-is-this" title="What is this?" divided>
        <template #description>Point at a highlight<PartRef :number="2" /> and its details<PartRef :number="3" /> open.</template>
        <LoupeSite highlights description="The same page. The breadcrumbs are highlighted, and their details show a name, where they live, and links to the style guide, GitHub and Figma." />
        <ul class="links">
          <li v-for="link in LINKS" :key="link.title" class="link">
            <UiIconTile :name="link.icon" />
            <div><h3 class="font-semibold text-ink-strong">{{ link.title }}</h3><p class="text-sm text-ink-secondary">{{ link.body }}</p></div>
          </li>
        </ul>
      </GuideSection>

      <GuideSection id="screen-size" title="Which screen size am I on?" divided>
        <template #description>The red line on the ruler<PartRef :number="1" /> is you.</template>
        <UiGridPanel>
          <p class="sr-only">An example ruler, with a mark at each width in the list. The red line is at {{ EXAMPLE.width }} pixels, between Large and Extra Large.</p>
          <LoupeRuler class="rounded-card border border-line-strong" :number="1" inert />
          <div class="mt-4 grid sm:grid-cols-2 gap-4">
            <LoupeSizes class="card p-3" />
            <ul class="card tips"><li v-for="tip in SIZE_TIPS" :key="tip" class="tip"><AppIcon name="check" class="tip-icon" />{{ tip }}</li></ul>
          </div>
        </UiGridPanel>
      </GuideSection>

      <GuideSection id="layout" title="How is this laid out?" divided>
        <template #description>Turn on Layout inspector in the panel<PartRef :number="4" />.</template>
        <LoupeSite panel layouts description="The same page with the layout inspector on. A dashed line goes around six boxes, labeled Grid." />
        <div class="card mt-3 px-5 py-4">
          <h3 class="mb-2.5 font-semibold text-ink-strong">It lists every grid and flex box, and its spacing</h3>
          <ul class="flex flex-col gap-2">
            <li v-for="layout in LAYOUTS" :key="layout.kind" class="layout"><UiPill :tone="layout.tone">{{ layout.kind }}</UiPill><UiCode>{{ layout.selector }}</UiCode>{{ layout.spacing }}</li>
          </ul>
        </div>
      </GuideSection>

      <GuideSection id="panel" title="Anatomy of the panel" divided>
        <template #description>The panel<PartRef :number="4" /> stays in the top right corner while Loupe is on.</template>
        <div class="panel-parts">
          <UiGridPanel tag="figure" class="panel-picture">
            <LoupePanel :number="4" sizes inert />
            <figcaption class="sr-only">Loupe’s panel, with its parts in the order of the table.</figcaption>
          </UiGridPanel>
          <UiTable caption="The parts of the panel" bordered class="panel-table">
            <thead><tr><th scope="col">Part</th><th scope="col">Does this</th></tr></thead>
            <tbody>
              <tr v-for="[part, does] in PANEL_PARTS" :key="part"><th scope="row">{{ part }}</th><td>{{ does }}</td></tr>
            </tbody>
          </UiTable>
        </div>
      </GuideSection>

      <GuideSection id="add-yours" title="Add your component" description="Loupe finds components by these attributes." divided>
        <UiCodeBlock :code="CODE" label="Vue" full />
        <UiTable caption="Loupe’s attributes" bordered class="mt-4">
          <thead><tr><th scope="col">Name</th><th scope="col">What it’s for</th></tr></thead>
          <tbody>
            <tr v-for="[name, use] in ATTRIBUTES" :key="name"><th scope="row"><UiCode>{{ name }}</UiCode></th><td>{{ use }}</td></tr>
          </tbody>
        </UiTable>
      </GuideSection>

      <GuideSection id="everyone" title="Make it work for everyone" description="Loupe helps you check a page, too." divided>
        <EveryoneRows :items="EVERYONE" />
      </GuideSection>

      <PageSources :sources="SOURCES" guide />
      <PagePager class="mt-14" :previous="{ to: '/components/export', label: 'Component library export' }" :next="{ to: '/admin/dependencies', label: 'Dependency graph' }" />
    </PageAside>
  </PageShell>
</template>

<script setup>
import LoupePanel from '../components/loupe-page/LoupePanel.vue';
import LoupeRuler from '../components/loupe-page/LoupeRuler.vue';
import LoupeSite from '../components/loupe-page/LoupeSite.vue';
import LoupeSizes from '../components/loupe-page/LoupeSizes.vue';
import PartRef from '../components/loupe-page/PartRef.vue';
import AnatomyNotes from '../components/patterns/AnatomyNotes.vue';
import { EveryoneRows, GuideSection, PageAside, PageHeroPanel, PageKeyPoints, PagePager, PageReadingTime, PageShell, PageSources, UiCode, UiCodeBlock, UiGridPanel, UiIconTile, UiKeys, UiPill, UiTable } from '../components/ui';
import { ATTRIBUTES, CODE, EVERYONE, EXAMPLE, KEY_POINTS, LAYOUTS, LINKS, PANEL_PARTS, PARTS, SIZE_TIPS, SOURCES } from '../data/loupePage.js';

/** The page about Loupe. The tool itself is components/LoupeTool.vue, and what this page says is in data/loupePage.js. */
const SECTIONS = [
  { id: 'turn-it-on', title: 'Turn it on' },
  { id: 'anatomy', title: 'Anatomy of Loupe' },
  { id: 'what-is-this', title: 'What is this?' },
  { id: 'screen-size', title: 'Which screen size am I on?' },
  { id: 'layout', title: 'How is this laid out?' },
  { id: 'panel', title: 'Anatomy of the panel' },
  { id: 'add-yours', title: 'Add your component' },
  { id: 'everyone', title: 'Make it work for everyone' },
  { id: 'sources', title: 'Sources' },
];

const RELATED = [
  { to: '/components/status', label: 'Component status' },
  { to: '/admin/dependencies', label: 'Dependency graph' },
  { to: '/getting-started/foundations/responsiveness', label: 'Responsiveness' },
  { to: '/guidelines/css-grid-layout', label: 'CSS grid layout' },
];
</script>

<style scoped>
.card {
  @apply rounded-card border border-line bg-surface-raised;
}
.keys {
  @apply grid sm:grid-cols-2 rounded-card border border-line bg-surface-raised divide-y sm:divide-y-0 sm:divide-x divide-line;
}
.keys-system {
  @apply flex flex-col gap-2 p-5;
}
.keys-system dt {
  @apply text-sm text-ink-secondary;
}
.links {
  @apply mt-3 grid sm:grid-cols-3 rounded-card border border-line bg-surface-raised divide-y sm:divide-y-0 sm:divide-x divide-line;
}
.link {
  @apply flex items-center gap-3 px-4 py-3.5;
}
.tips {
  @apply flex flex-col gap-2.5 p-4 text-sm text-ink-secondary;
}
.tip {
  @apply flex items-start gap-2.5;
}
.tip-icon {
  @apply mt-0.5 flex-none text-base text-success;
}
.layout {
  @apply flex flex-wrap items-center gap-2.5 rounded-control border border-line px-3 py-2 text-sm text-ink-secondary;
}
.panel-parts {
  @apply grid md:grid-cols-5 gap-4;
}
.panel-picture {
  @apply grid place-items-center md:col-span-2;
}
.panel-table {
  @apply md:col-span-3;
}
</style>
