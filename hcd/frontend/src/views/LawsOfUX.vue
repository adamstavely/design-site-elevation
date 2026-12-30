<template>
  <PageShell width="wide">
    <PageHeroPanel eyebrow="HCD guideline · How we work" title="Laws of UX" lead="Thirty things psychology tells us about how people see, choose, remember and act. Use them to explain a design, or to fix one." spot="site/laws-of-ux">
      <template #actions><span class="laws-count"><AppIcon name="list" class="text-base" />{{ lawsOfUX.length }} laws</span></template>
    </PageHeroPanel>

    <div class="laws-tools">
      <div class="laws-search"><UiInput v-model="search" type="search" label="Find a law" hide-label placeholder="Find a law" icon="search" /></div>
      <div class="laws-filters" role="group" aria-label="Show">
        <button v-for="option in options" :key="option.id" type="button" class="laws-filter" :aria-pressed="group === option.id" @click="group = option.id">{{ option.label }}</button>
      </div>
    </div>
    <UiAnnounce :text="filtering ? found : ''" />

    <GuideSection v-for="section in shown" :id="section.id" :key="section.id" :title="section.title" divided>
      <ul class="laws-grid">
        <li v-for="law in section.laws" :key="law.id"><LawCard :law="law" /></li>
      </ul>
    </GuideSection>
    <UiEmptyState v-if="!shown.length" title="No laws match that" body="Try another word, or look through all 30." spot="site/laws-of-ux" class="mt-9">
      <template #actions><UiButton icon="rotate-ccw" @click="reset">Show all laws</UiButton></template>
    </UiEmptyState>

    <PageSources :sources="[COLLECTION]" guide :cited="false" />
    <PagePager class="mt-14" :previous="{ to: '/hcd/process', label: 'HCD process' }" :next="{ to: '/hcd/research', label: 'User research' }" />
  </PageShell>
</template>

<script setup>
import { computed, ref } from 'vue';
import LawCard from '../components/laws/LawCard.vue';
import { COLLECTION, lawGroups, lawsOfUX } from '../data/lawsOfUX.js';
import { AppIcon, GuideSection, PageHeroPanel, PagePager, PageShell, PageSources, UiAnnounce, UiButton, UiEmptyState, UiInput } from '../components/ui';

const ALL = 'all';
const options = [{ id: ALL, label: `All ${lawsOfUX.length}` }, ...lawGroups.map(({ id, short, laws }) => ({ id, label: `${short} ${laws.length}` }))];

const search = ref('');
const group = ref(ALL);
const filtering = computed(() => Boolean(search.value.trim()) || group.value !== ALL);

// People type "hicks" and "Hick's" as well as "Hick’s"
const plain = (words) => words.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '');
const shown = computed(() => {
  const wanted = plain(search.value.trim());
  return lawGroups
    .filter(({ id }) => group.value === ALL || group.value === id)
    .map((g) => ({ ...g, laws: g.laws.filter((law) => plain(`${law.name} ${law.description} ${law.see}`).includes(wanted)) }))
    .filter((g) => g.laws.length);
});
const count = computed(() => shown.value.reduce((sum, g) => sum + g.laws.length, 0));
const found = computed(() => `${count.value} ${count.value === 1 ? 'law' : 'laws'} shown`);

const reset = () => {
  search.value = '';
  group.value = ALL;
};
</script>

<style scoped>
.laws-count {
  @apply inline-flex items-center gap-1.5 text-sm text-ink-secondary;
}
.laws-tools {
  @apply flex flex-wrap items-end gap-2 mt-7;
}
.laws-search {
  @apply w-full sm:w-80;
}
.laws-filters {
  @apply flex flex-wrap gap-2;
}
.laws-filter {
  @apply min-h-9 rounded-pill border bg-surface-raised px-3.5 text-base font-medium text-ink hover:bg-fill-hover;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus;
  border-color: var(--tc-border-strong);
}
.laws-filter[aria-pressed='true'] {
  @apply bg-accent-subtle text-accent-text;
  border-color: var(--tc-accent);
}
.laws-grid {
  @apply grid sm:grid-cols-2 lg:grid-cols-3 gap-4;
}
</style>
