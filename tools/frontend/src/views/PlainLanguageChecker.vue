<template>
  <PageShell>
    <PageHeroPanel
      :back="{ to: '/tools', label: 'Tools' }"
      title="Plain-language checker"
      lead="See how hard your words are to read, and fix the ones that don’t sound like us."
      spot="tools/plain-language-checker"
    />

    <PageSection>
      <div class="grid items-start gap-6 lg:grid-cols-5">
        <CheckerEditor v-model="text" class="lg:sticky lg:top-6 lg:col-span-3" :issues="issues" :selected="selected" @select="selected = $event">
          <template #actions>
            <UiButton variant="ghost" icon="file-text" @click="loadExample">Load an example</UiButton>
            <UiButton variant="primary" icon="copy" :disabled="!text.trim()" @click="copy">Copy text</UiButton>
          </template>
        </CheckerEditor>
        <div class="grid min-w-0 gap-6 lg:col-span-2">
          <InlineNotice :notice="notice" @dismiss="clearNotice" />
          <ReadingLevel :level="level" />
          <CheckerIssues v-model:selected="selected" :issues="issues" :empty="!text.trim()" :ignored="ignored.length" @fix="fix" @ignore="ignore" @restore="ignored = []" />
        </div>
      </div>
    </PageSection>

    <PageSection title="How this works" divided>
      <div class="grid gap-3 max-w-prose text-base text-ink-secondary">
        <p>The reading level is a Flesch-Kincaid grade. It uses the length of your sentences and words to estimate the years of school someone needs to read them. Grade 8 fits the reading level W3C recommends, about seven to nine years of school.<UiCite :number="1" /></p>
        <p>The wording checks come from our own guidance and the federal plain language guide.<UiCite :number="2" /> They match words, not meaning. If one is wrong for your text, choose <strong class="font-medium text-ink">Ignore</strong>.</p>
      </div>
    </PageSection>

    <PageSources :sources="sources" />
  </PageShell>
</template>

<script setup>
import { computed, ref } from 'vue';
import InlineNotice from '../components/InlineNotice.vue';
import CheckerEditor from '../components/language-checker/CheckerEditor.vue';
import CheckerIssues from '../components/language-checker/CheckerIssues.vue';
import ReadingLevel from '../components/language-checker/ReadingLevel.vue';
import { PageHeroPanel, PageSection, PageShell, PageSources, UiButton, UiCite } from '../components/ui';
import { useNotice } from '../composables/useNotice.js';
import { SOURCES } from '../data/sources.js';
import { applyFix, EXAMPLE_TEXT, findIssues, readingLevel } from '../utils/plainLanguage.js';

const readingLevelSource = {
  title: 'Understanding Success Criterion 3.1.5: Reading Level',
  publisher: 'W3C Web Accessibility Initiative',
  url: 'https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html',
  use: 'Referenced',
  checked: '2026-12-30',
};
const sources = [readingLevelSource, SOURCES.plainLanguage];
const { notice, showNotice, clearNotice } = useNotice();

const text = ref('');
/** The id of the open issue */
const selected = ref(null);
/** The keys of ignored issues, so ignoring one ignores the same words everywhere */
const ignored = ref([]);

const issues = computed(() => findIssues(text.value).filter(({ key }) => !ignored.value.includes(key)));
const level = computed(() => readingLevel(text.value));

const loadExample = () => {
  text.value = EXAMPLE_TEXT;
  selected.value = null;
  ignored.value = [];
};
const fix = (issue) => {
  text.value = applyFix(text.value, issue);
  selected.value = null;
};
const ignore = (issue) => {
  ignored.value = [...ignored.value, issue.key];
  selected.value = null;
};
const copy = async () => {
  try {
    await navigator.clipboard.writeText(text.value);
    showNotice('Text copied', 'success');
  } catch {
    showNotice('Your browser blocked copying. Select the text and copy it yourself.', 'error');
  }
};
</script>
