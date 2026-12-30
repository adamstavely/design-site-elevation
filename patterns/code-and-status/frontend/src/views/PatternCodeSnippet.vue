<template>
  <NotFound v-if="!pattern" />

  <PageShell v-else>
    <PageAside :sections="sections" :related="related">
      <PageHeroPanel eyebrow="Pattern · Code" :title="pattern.title" :lead="page.lead" spot="foundations/pattern-code-snippet">
        <template #actions>
          <p class="facts">
            <UiPill>{{ pattern.category }}</UiPill>
            <UiPill>{{ pattern.complexity }}</UiPill>
            <UiPill v-if="status" :tone="statusTone(status)">{{ statusLabel(status) }}</UiPill>
            <span class="facts-time"><AppIcon name="clock" class="text-base" />{{ page.minutes }} min read</span>
          </p>
        </template>
      </PageHeroPanel>

      <section class="key" aria-labelledby="key-title">
        <h2 id="key-title" class="key-title"><AppIcon name="lightbulb" class="text-base" />Key points</h2>
        <ul class="key-list"><li v-for="point in page.key" :key="point">{{ point }}</li></ul>
      </section>

      <GuideSection id="anatomy" :title="page.anatomy.title" description="The numbers match: the part, and the code behind it." divided>
        <CodeAnatomy :code="page.anatomy.code" :notes="page.anatomy.notes">
          <PatternPicture :parts="page.anatomy.picture" :alt="page.anatomy.alt" :bare="page.anatomy.bare" />
        </CodeAnatomy>
      </GuideSection>

      <GuideSection id="moments" title="What happens, moment by moment" divided>
        <PatternMoments :moments="page.moments" />
      </GuideSection>

      <GuideSection id="easy-to-get-wrong" title="Easy to get wrong" divided>
        <div class="grid sm:grid-cols-2 gap-4">
          <UiDoDont v-for="tone in ['do', 'dont']" :key="tone" :tone="tone">
            <template #example><PatternPicture :parts="page[tone].picture" :bare="page[tone].bare" /></template>
            {{ page[tone].text }}
          </UiDoDont>
        </div>
      </GuideSection>

      <GuideSection id="code" title="Copy the code" divided>
        <UiCodeTabs v-model="framework" :tabs="codeTabs" :label="`${pattern.title} code`" />
        <UiTable :caption="`What ${pattern.title} takes and sends`" bordered class="mt-4">
          <thead>
            <tr><th scope="col">Name</th><th scope="col">Type</th><th scope="col">What it’s for</th></tr>
          </thead>
          <tbody>
            <tr v-for="prop in pattern.props" :key="prop.name">
              <th scope="row" class="prop-name"><UiCode>{{ prop.name }}</UiCode><span v-if="prop.required" class="prop-required">Required</span></th>
              <td class="capitalize">{{ prop.type }}</td>
              <td><PatternText :text="prop.description" /><span v-if="prop.default" class="prop-default">Starts as <UiCode>{{ prop.default }}</UiCode></span></td>
            </tr>
          </tbody>
        </UiTable>
      </GuideSection>

      <GuideSection id="example" :title="page.example.title" :description="page.example.text" divided>
        <UiGridPanel>
          <div class="example"><PatternPicture :parts="page.example.picture" :alt="page.example.alt" :bare="page.example.bare" /></div>
        </UiGridPanel>
        <UiPanel flush class="mt-3">
          <UiDisclosure title="Show the code" icon="code" :meta="`Vue, ${exampleCode.split('\n').length} lines`">
            <UiCodeBlock :code="exampleCode" :label="`${page.example.title}, Vue`" full />
          </UiDisclosure>
        </UiPanel>
      </GuideSection>

      <GuideSection id="choose" title="Is this the one you need?" divided>
        <PatternChoices :choices="page.choices" />
      </GuideSection>

      <GuideSection id="everyone" title="Make it work for everyone" divided>
        <EveryoneRows :items="page.everyone" />
      </GuideSection>

      <GuideSection id="ship" title="Before you ship" divided>
        <ShipList :key="pattern.slug" :items="page.ship" />
      </GuideSection>

      <PageSources :sources="page.sources" guide />
      <PagePager class="mt-14" :previous="neighbour(-1)" :next="neighbour(1)" />
    </PageAside>
  </PageShell>
</template>

<script setup>
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import CodeAnatomy from '../components/patterns/CodeAnatomy.vue';
import PatternChoices from '../components/patterns/PatternChoices.vue';
import PatternMoments from '../components/patterns/PatternMoments.vue';
import PatternPicture from '../components/patterns/PatternPicture.vue';
import PatternText from '../components/patterns/PatternText.vue';
import ShipList from '../components/patterns/ShipList.vue';
import { AppIcon, EveryoneRows, GuideSection, PageAside, PageHeroPanel, PagePager, PageShell, PageSources, UiCode, UiCodeBlock, UiCodeTabs, UiDisclosure, UiDoDont, UiGridPanel, UiPanel, UiPill, UiTable } from '../components/ui';
import { statusLabel, statusTone, toComponentId, useComponentPatternStatus } from '../composables/useComponentPatternStatus.js';
import { patternPages } from '../data/patternPages.js';
import { FRAMEWORKS, patternSnippets, snippetForSlug } from '../data/patternSnippets.js';
import NotFound from './NotFound.vue';

/**
 * A code pattern (/patterns/<slug>): its code from data/patternSnippets.js, and
 * the rest of the page from data/patternPages.js. Its status comes from the
 * patterns library (GET /patterns-library/patterns), when the library has it.
 */
const route = useRoute();

const pattern = computed(() => snippetForSlug(route.path.split('/').pop()));
const page = computed(() => patternPages[pattern.value.slug]);

const framework = ref('vue');
const codeTabs = computed(() => FRAMEWORKS.map((f) => ({ ...f, code: pattern.value.code[f.value] })));
const exampleCode = computed(() => pattern.value.usageExamples[0].code);

const sections = computed(() => [
  { id: 'anatomy', title: page.value.anatomy.title },
  { id: 'moments', title: 'What happens, moment by moment' },
  { id: 'easy-to-get-wrong', title: 'Easy to get wrong' },
  { id: 'code', title: 'Copy the code' },
  { id: 'example', title: page.value.example.title },
  { id: 'choose', title: 'Is this the one you need?' },
  { id: 'everyone', title: 'Make it work for everyone' },
  { id: 'ship', title: 'Before you ship' },
  { id: 'sources', title: 'Sources' },
]);

const STATUS_PAGE = { to: '/patterns/status', label: 'Pattern status' };
const related = computed(() => [...pattern.value.related.map(({ to, title }) => ({ to, label: title })).filter(({ to }) => to !== STATUS_PAGE.to), STATUS_PAGE]);

// The code patterns read as a loop, so the last leads back to the first
const neighbour = (step) => {
  const { length } = patternSnippets;
  const { slug, title } = patternSnippets[(patternSnippets.indexOf(pattern.value) + step + length) % length];
  return { to: `/patterns/${slug}`, label: title };
};

// Extra to the page, so if the library can't be reached the status is simply left out
const { patterns, loadPatterns } = useComponentPatternStatus();
const status = computed(() => patterns.value.find((p) => toComponentId(p.name) === pattern.value?.slug)?.status);
loadPatterns();
</script>

<style scoped>
.facts {
  @apply flex flex-wrap items-center gap-2.5;
}
.facts-time {
  @apply inline-flex items-center gap-1.5 text-sm text-ink-secondary;
}
.key {
  @apply mt-7 rounded-card border border-line bg-surface-raised p-5;
}
.key-title {
  @apply flex items-center gap-2 mb-2 text-md font-semibold text-ink-strong;
}
.key-list {
  @apply flex flex-col gap-1.5 pl-4 list-disc text-base text-ink-strong marker:text-accent;
}
/* A long name wraps on phones, so the table never widens the page */
.prop-name {
  @apply min-w-28;
  overflow-wrap: anywhere;
}
.prop-required {
  @apply block mt-1 text-xs font-normal text-ink-secondary;
}
.prop-default {
  @apply block mt-1;
}
.example {
  @apply mx-auto w-full max-w-md;
}
</style>
