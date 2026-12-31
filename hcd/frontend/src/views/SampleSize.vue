<template>
  <PageShell>
    <PageHeroPanel
      :back="{ to: '/hcd', label: 'Human-centered design' }"
      title="Sample size"
      lead="Find out how many people to test with, before you start inviting them."
      spot="research/sample-size"
    />

    <PageSection>
      <div class="grid items-start gap-6 lg:grid-cols-5">
        <UiPanel title="What do you want to do?" class="lg:col-span-2">
          <UiRadioChoices v-model="goal" aria-label="What do you want to do?" :options="goals" />
          <UiRadioChoices v-if="goal === 'find'" v-model="share" label="Catch problems that affect at least" hint="Rarer problems take more people to spot." :options="shares" />
          <UiRadioChoices v-else v-model="margin" label="How close should the number be?" hint="Within 15 points means a result of 60% could really be 45% to 75%." :options="margins" />
        </UiPanel>
        <SampleSizeResult class="lg:col-span-3" :goal="goal" :value="goal === 'find' ? share : margin" />
      </div>
    </PageSection>

    <PageSection title="How this is worked out" divided>
      <div class="grid gap-3 max-w-prose text-base text-ink-secondary">
        <p><strong class="font-medium text-ink">Finding problems.</strong> Each person you add has another chance of meeting the problem. We add people until that chance reaches 85%. Nielsen Norman Group uses the same sum to suggest five people for a round of testing.<UiCite :number="1" /></p>
        <p><strong class="font-medium text-ink">Measuring success.</strong> We find how many people keep the result this close 95% of the time. For 15 points that’s 39, which Nielsen Norman Group rounds up to 40.<UiCite :number="2" /></p>
        <p>Test with more than one group, such as new and returning users? Use the number for each group.</p>
      </div>
    </PageSection>

    <PageSources :sources="sources" />
  </PageShell>
</template>

<script setup>
import { ref } from 'vue';
import SampleSizeResult from '../components/study/SampleSizeResult.vue';
import { PageHeroPanel, PageSection, PageShell, PageSources, UiCite, UiPanel, UiRadioChoices } from '../components/ui';
import { STUDY_SOURCES } from '../data/studySources.js';

const sources = [STUDY_SOURCES.fiveUsers, STUDY_SOURCES.fortyUsers];

const goal = ref('find');
const share = ref(3);
const margin = ref(15);

const goals = [
  { value: 'find', label: 'Find problems to fix', hint: 'Watch people, fix what stops them, test again.' },
  { value: 'measure', label: 'Measure how many succeed', hint: 'Report a number, or compare it with last time.' },
];
/** One in this many people */
const shares = [3, 5, 10].map((value) => ({ value, label: `1 in ${value} people` }));
/** Points either way */
const margins = [
  { value: 20, label: 'Rough, within 20 points' },
  { value: 15, label: 'Standard, within 15 points' },
  { value: 10, label: 'Close, within 10 points' },
];
</script>
