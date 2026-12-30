<template>
  <PageShell>
    <PageHeroPanel eyebrow="Components" title="Component status" lead="See what’s ready to use, and what’s still being worked on." spot="admin/component-status" />

    <UiLoading v-if="loadingComponents && !components.length" label="Loading components…" variant="cards" class="mt-9" />

    <UiCallout v-else-if="componentsError" tone="danger" title="Components couldn't be loaded" role="alert" class="mt-9">
      {{ apiErrorMessage(componentsError) }}
      <template #actions>
        <UiButton size="sm" icon="refresh-cw" @click="loadComponents">Try again</UiButton>
      </template>
    </UiCallout>

    <UiEmptyState v-else-if="!components.length" title="No components yet" body="Components added to the library appear here with their status." class="mt-9" />

    <template v-else>
      <GuideSection id="where-things-stand" title="Where things stand">
        <StageBar v-model="selectedStatus" :stages="STATUSES" :counts="counts" :all="ALL">{{ total }}. Pick a stage to see only those.</StageBar>
      </GuideSection>

      <GuideSection id="all-components" title="All components" divided>
        <div class="status-tools">
          <div class="status-search"><UiInput v-model="search" type="search" label="Find a component" hide-label placeholder="Find a component" icon="search" /></div>
          <UiSegmented v-model="selectedStatus" aria-label="Show components by status" :options="filterOptions" />
        </div>
        <UiAnnounce :text="announcement" />

        <UiTable v-if="shown.length" caption="Components and their status" bordered>
          <thead>
            <tr>
              <th scope="col" :aria-sort="ascending ? 'ascending' : 'descending'">
                <button type="button" class="status-sort" @click="ascending = !ascending">Component<AppIcon :name="ascending ? 'arrow-up' : 'arrow-down'" class="text-sm" /></button>
              </th>
              <th scope="col">Depends on</th>
              <th scope="col">Status</th>
              <th scope="col">Last changed</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="component in shown" :key="component.id">
              <th scope="row" class="status-component"><PatternName :pattern="component" :to="componentPage(component.id)" /></th>
              <td>{{ dependencyNames(component) }}</td>
              <td class="whitespace-nowrap"><UiPill :tone="statusTone(component.status)">{{ statusLabel(component.status) }}</UiPill></td>
              <td class="whitespace-nowrap">{{ formatDate(component.updatedAt) }}</td>
            </tr>
          </tbody>
        </UiTable>
        <UiEmptyState v-else title="No components match" :body="search ? `Nothing here matches “${search}”.` : `Nothing is ${statusLabel(selectedStatus).toLowerCase()} right now.`">
          <template #actions>
            <UiButton icon="list" @click="showAll">Show all components</UiButton>
          </template>
        </UiEmptyState>
      </GuideSection>

      <GuideSection v-if="recent.length" id="just-changed" title="Just changed" divided>
        <ol class="status-list">
          <PatternRow v-for="component in recent" :key="component.id" v-bind="look(component)" :note="formatDate(component.updatedAt)">
            <strong class="status-strong">{{ component.name }}</strong> is {{ statusLabel(component.status).toLowerCase() }}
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
          <PatternRow v-for="component in sunsetting" :key="component.id" v-bind="look(component)" :note="component.updatedAt ? `Changed ${formatDate(component.updatedAt)}` : ''"><PatternName :pattern="component" :to="componentPage(component.id)" /></PatternRow>
        </ul>
        <p v-else class="status-list status-none">Nothing right now.</p>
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
import { STATUSES, componentPage, statusLabel, statusTone, useComponentPatternStatus } from '../composables/useComponentPatternStatus.js';
import { apiErrorMessage } from '../services/api.js';

/**
 * Where every component in the library stands (GET /api/v1/components).
 * Read only: people who can edit components change a status on the Content management page.
 */
const { components, loadingComponents, componentsError, loadComponents } = useComponentPatternStatus();

const ALL = 'all';
const NUMBERS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

const selectedStatus = ref(ALL);
const search = ref('');
const ascending = ref(true);

const sunsetting = computed(() => components.value.filter((p) => p.status === 'sunsetting'));
const recent = computed(() =>
  components.value
    .filter((p) => p.updatedAt)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 3),
);

const counts = computed(() => Object.fromEntries(STATUSES.map((stage) => [stage.value, components.value.filter((p) => p.status === stage.value).length])));
const countOf = (n) => `${NUMBERS[n] ?? n} ${n === 1 ? 'component' : 'components'}`;
const total = computed(() => countOf(components.value.length));

const filterOptions = computed(() => [
  { value: ALL, label: `All ${components.value.length}` },
  ...STATUSES.map((stage) => ({ value: stage.value, label: `${stage.label} ${counts.value[stage.value]}` })),
]);

const shown = computed(() => {
  const query = search.value.trim().toLowerCase();
  return components.value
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

const namesById = computed(() => new Map(components.value.map((c) => [c.id, c.name])));
const dependencyNames = (component) => (component.dependencies ?? []).map((id) => namesById.value.get(id)).filter(Boolean).join(', ') || 'Nothing';
const formatDate = (iso) => (iso ? new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : 'Not recorded');

loadComponents();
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
.status-component {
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
