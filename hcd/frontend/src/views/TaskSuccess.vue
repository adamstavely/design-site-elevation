<template>
  <PageShell>
    <PageHeroPanel
      :back="{ to: '/hcd', label: 'Human-centered design' }"
      title="Task success and ease"
      lead="Record how each task went in a usability test, and see which one to fix first."
      spot="research/task-success"
    />

    <PageSection>
      <div class="grid gap-6">
        <InlineNotice :notice="notice" @dismiss="clearNotice" />
        <UiTabs v-model="tab" label="Steps" :tabs="tabs">
          <template #record><TaskRecord :session="session" @results="showResults" @example="loadExample" @clear="startOver" /></template>
          <template #results><TaskResults :results="session.results.value" @copy="copy" @download="download" @record="tab = 'record'" /></template>
        </UiTabs>
      </div>
    </PageSection>

    <PageSection title="How this is worked out" divided>
      <div class="grid gap-3 max-w-prose text-base text-ink-secondary">
        <p><strong class="font-medium text-ink">Finished.</strong> Only people who finished on their own count. The blue bar is a 95% range, worked out in a way that holds up with few people (adjusted Wald).<UiCite :number="1" /> It shows where the number would likely land if everyone tried the task. Typical is 78%.<UiCite :number="2" /></p>
        <p><strong class="font-medium text-ink">Ease.</strong> This is the Single Ease Question, asked right after a task. The score is the average answer. Typical is about 5.5 out of 7.<UiCite :number="3" /></p>
        <p>Not sure how many people to test with? Use the <UiLink to="/hcd/sample-size">sample size</UiLink> tool.</p>
      </div>
    </PageSection>

    <PageSources :sources="sources" />
  </PageShell>
</template>

<script setup>
import { ref } from 'vue';
import InlineNotice from '../components/InlineNotice.vue';
import TaskRecord from '../components/study/TaskRecord.vue';
import TaskResults from '../components/study/TaskResults.vue';
import { PageHeroPanel, PageSection, PageShell, PageSources, UiCite, UiLink, UiTabs } from '../components/ui';
import { confirmDialog } from '../composables/useConfirm.js';
import { useNotice } from '../composables/useNotice.js';
import { useTaskStudy } from '../composables/useTaskStudy.js';
import { STUDY_SOURCES } from '../data/studySources.js';
import { toCSV } from '../utils/csv.js';
import { focusSoon } from '../utils/focusAfterRemoval.js';
import { downloadText } from '../utils/tokenExport.js';

const sources = [STUDY_SOURCES.smallSamples, STUDY_SOURCES.completionRates, STUDY_SOURCES.easeQuestion];
const tabs = [
  { value: 'record', label: 'Record', icon: 'clipboard-list' },
  { value: 'results', label: 'Results', icon: 'chart-column' },
];

const tab = ref('record');
const session = useTaskStudy();
const { notice, showNotice, clearNotice } = useNotice();

/** The button is at the end of a long table, so go to the top of the results */
const showResults = () => {
  tab.value = 'results';
  focusSoon('#results-heading');
};

/** Both of these replace what's been recorded, so they ask first */
const replaceStudy = async (question, change) => {
  if (session.hasAnswers.value && !(await confirmDialog({ ...question, message: 'This deletes every answer you’ve recorded. You can’t undo it.', danger: true }))) return;
  change();
};
const startOver = () => replaceStudy({ title: 'Start a new study?', confirmLabel: 'Delete and start over' }, session.startOver);
const loadExample = () => replaceStudy({ title: 'Replace your study with the example?', confirmLabel: 'Delete and load the example' }, session.loadExample);

const copy = async () => {
  const lines = session.results.value.map(
    ({ name, finished, helped, people, ease }) => `${name}: ${finished} of ${people} finished on their own${helped ? `, ${helped} more with help` : ''}.${ease ? ` Ease ${ease.toFixed(1)} out of 7.` : ''}`,
  );
  try {
    await navigator.clipboard.writeText(lines.join('\n'));
    showNotice('Results copied', 'success');
  } catch {
    showNotice('Your browser blocked copying. Download the CSV instead.', 'error');
  }
};
const download = () =>
  downloadText({ content: toCSV(['Task', 'Person', 'Finished', 'Ease (1 to 7)'], session.rows.value), filename: 'task-success.csv', mime: 'text/csv;charset=utf-8' });
</script>
