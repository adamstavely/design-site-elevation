<template>
  <PageShell>
    <PageHeroPanel eyebrow="Patterns" title="Pattern status" lead="See what’s ready to use, and what’s still being worked on." spot="admin/pattern-status" />

    <UiLoading v-if="loadingPatterns && !patterns.length" label="Loading patterns…" variant="cards" class="mt-9" />

    <UiCallout v-else-if="patternsError" tone="danger" title="Patterns couldn't be loaded" role="alert" class="mt-9">
      {{ apiErrorMessage(patternsError) }}
      <template #actions>
        <UiButton size="sm" icon="refresh-cw" @click="loadPatterns">Try again</UiButton>
      </template>
    </UiCallout>

    <UiEmptyState v-else-if="!patterns.length" title="No patterns yet" body="Patterns added to the patterns library appear here with their status." class="mt-9" />

    <template v-else>
      <GuideSection id="where-things-stand" title="Where things stand">
        <StageBar v-model="selectedStatus" :stages="STATUSES" :counts="counts" :all="ALL">{{ total }}. Pick a stage to see only those.</StageBar>
      </GuideSection>

      <GuideSection id="all-patterns" title="All patterns" divided>
        <div class="status-tools">
          <div class="status-search"><UiInput v-model="search" type="search" label="Find a pattern" hide-label placeholder="Find a pattern" icon="search" /></div>
          <UiSegmented v-model="selectedStatus" aria-label="Show patterns by status" :options="filterOptions" />
        </div>
        <UiAnnounce :text="announcement" />

        <UiTable v-if="shown.length" caption="Patterns and their status" bordered>
          <thead>
            <tr>
              <th scope="col" :aria-sort="ascending ? 'ascending' : 'descending'">
                <button type="button" class="status-sort" @click="ascending = !ascending">Pattern<AppIcon :name="ascending ? 'arrow-up' : 'arrow-down'" class="text-sm" /></button>
              </th>
              <th scope="col">Kind</th>
              <th scope="col">Status</th>
              <th scope="col">Last changed</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="pattern in shown" :key="pattern.id">
              <th scope="row" class="status-pattern"><PatternName :pattern="pattern" /></th>
              <td class="whitespace-nowrap">{{ categoryLabel(pattern.category) }}</td>
              <td class="whitespace-nowrap"><UiPill :tone="statusTone(pattern.status)">{{ statusLabel(pattern.status) }}</UiPill></td>
              <td class="whitespace-nowrap">{{ formatDate(pattern.updatedAt) }}</td>
            </tr>
          </tbody>
        </UiTable>
        <UiEmptyState v-else title="No patterns match" :body="search ? `Nothing here matches “${search}”.` : `Nothing is ${statusLabel(selectedStatus).toLowerCase()} right now.`">
          <template #actions>
            <UiButton icon="list" @click="showAll">Show all patterns</UiButton>
          </template>
        </UiEmptyState>
      </GuideSection>

      <GuideSection v-if="recent.length" id="just-changed" title="Just changed" divided>
        <ol class="status-list">
          <PatternRow v-for="pattern in recent" :key="pattern.id" v-bind="look(pattern)" :note="formatDate(pattern.updatedAt)">
            <strong class="status-strong">{{ pattern.name }}</strong> is {{ statusLabel(pattern.status).toLowerCase() }}
          </PatternRow>
        </ol>
      </GuideSection>

      <GuideSection id="stages" title="What each stage means" divided>
        <ul class="status-stages">
          <li v-for="stage in STATUSES" :key="stage.value" class="status-stage">
            <UiPill :tone="stage.tone">{{ stage.label }}</UiPill>
            <p class="status-stage-text">{{ stage.meaning }}</p>
          </li>
        </ul>
      </GuideSection>

      <GuideSection id="on-the-way-out" title="On the way out" description="These still work, but they won’t for long. Don’t start using them." divided>
        <ul v-if="sunsetting.length" class="status-list">
          <PatternRow v-for="pattern in sunsetting" :key="pattern.id" v-bind="look(pattern)" :note="pattern.updatedAt ? `Changed ${formatDate(pattern.updatedAt)}` : ''"><PatternName :pattern="pattern" /></PatternRow>
        </ul>
        <p v-else class="status-list status-none">Nothing right now.</p>
      </GuideSection>

      <GuideSection v-if="avoid.length" id="avoid" title="Patterns to avoid" description="These don’t have a status. Never use them." divided>
        <ul class="status-list">
          <PatternRow v-for="pattern in avoid" :key="pattern.id" icon="circle-x" tone="danger">
            <span class="status-avoid"><strong class="status-strong">{{ pattern.name }}</strong><span>{{ whyAvoid(pattern) }}</span></span>
          </PatternRow>
        </ul>
      </GuideSection>
    </template>
  </PageShell>
</template>

<script setup>
import { computed, ref } from 'vue';
import PatternName from '../components/patterns/PatternName.vue';
import PatternRow from '../components/patterns/PatternRow.vue';
import StageBar from '../components/patterns/StageBar.vue';
import { AppIcon, GuideSection, PageHeroPanel, PageShell, UiAnnounce, UiButton, UiCallout, UiEmptyState, UiInput, UiLoading, UiPill, UiSegmented, UiTable } from '../components/ui';
import { STATUSES, categoryLabel, statusLabel, statusTone, useComponentPatternStatus } from '../composables/useComponentPatternStatus.js';
import { apiErrorMessage } from '../services/api.js';

/**
 * Where every pattern in the patterns library stands (GET /patterns-library/patterns).
 * Read only: people who can edit patterns change a status on the Content management page.
 * Anti-patterns are never finished or retired, so they have their own list and no status here.
 */
const { patterns, loadingPatterns, patternsError, loadPatterns } = useComponentPatternStatus();

const ALL = 'all';
const NUMBERS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

const selectedStatus = ref(ALL);
const search = ref('');
const ascending = ref(true);

const isAntiPattern = (pattern) => pattern.category === 'anti-pattern';
const usable = computed(() => patterns.value.filter((p) => !isAntiPattern(p)));
const avoid = computed(() => patterns.value.filter(isAntiPattern));
const sunsetting = computed(() => usable.value.filter((p) => p.status === 'sunsetting'));
const recent = computed(() =>
  usable.value
    .filter((p) => p.updatedAt)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 3),
);

const counts = computed(() => Object.fromEntries(STATUSES.map((stage) => [stage.value, usable.value.filter((p) => p.status === stage.value).length])));
const countOf = (n) => `${NUMBERS[n] ?? n} ${n === 1 ? 'pattern' : 'patterns'}`;
const total = computed(() => countOf(usable.value.length));

const filterOptions = computed(() => [
  { value: ALL, label: `All ${usable.value.length}` },
  ...STATUSES.map((stage) => ({ value: stage.value, label: `${stage.label} ${counts.value[stage.value]}` })),
]);

const shown = computed(() => {
  const query = search.value.trim().toLowerCase();
  return usable.value
    .filter((p) => selectedStatus.value === ALL || p.status === selectedStatus.value)
    .filter((p) => !query || `${p.name} ${p.description}`.toLowerCase().includes(query))
    .sort((a, b) => a.name.localeCompare(b.name) * (ascending.value ? 1 : -1));
});

// Silent until someone searches or picks a stage
const announcement = computed(() => (search.value.trim() || selectedStatus.value !== ALL ? `${countOf(shown.value.length)} shown` : ''));

const showAll = () => {
  selectedStatus.value = ALL;
  search.value = '';
};

/** The status's icon and color, for a PatternRow */
const look = ({ status }) => {
  const { icon, tone } = STATUSES.find((stage) => stage.value === status) ?? STATUSES[0];
  return { icon, tone };
};
const whyAvoid = (pattern) => pattern.description.replace(/^anti-pattern:\s*/i, '');
const formatDate = (iso) => (iso ? new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : 'Not recorded');

loadPatterns();
</script>

<style scoped>
.status-tools {
  @apply flex flex-wrap items-center justify-between gap-3 mb-3.5;
}
.status-search {
  @apply w-full sm:w-72;
}
.status-sort {
  @apply inline-flex items-center gap-1 rounded-control hover:text-ink-strong;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus;
}
.status-pattern {
  @apply min-w-28;
}
.status-list {
  @apply rounded-card border border-line bg-surface-raised divide-y divide-line;
}
.status-none {
  @apply px-5 py-4 text-ink-secondary;
}
.status-strong {
  @apply font-semibold text-ink-strong;
}
.status-avoid {
  @apply grid gap-x-3.5 sm:grid-cols-4;
}
.status-avoid > :last-child {
  @apply sm:col-span-3;
}
.status-stages {
  @apply grid sm:grid-cols-2 lg:grid-cols-5 gap-4;
}
.status-stage {
  @apply rounded-card border border-line bg-surface-raised p-5;
}
.status-stage-text {
  @apply mt-2.5 text-ink-secondary;
}
</style>
