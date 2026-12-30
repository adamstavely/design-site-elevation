<template>
  <PageShell>
    <PageHeroPanel
      :back="{ to: '/tools', label: 'Tools' }"
      title="Plain-language checker"
      lead="See how hard your words are to read, and fix the ones that don’t sound like us."
      spot="tools/plain-language-checker"
    />

    <PageSection>
      <div class="grid gap-6 lg:grid-cols-5">
        <InlineNotice :notice="notice" class="lg:col-span-5" @dismiss="clearNotice" />
        <CheckerEditor ref="editor" v-model="text" class="lg:col-span-3" :issues="issues" :selected="current?.id" @select="selected = $event">
          <template #actions>
            <UiButton variant="ghost" icon="file-text" @click="loadExample">Load an example</UiButton>
            <UiButton variant="primary" icon="copy" :disabled="!text.trim()" @click="copy">Copy text</UiButton>
          </template>
        </CheckerEditor>
        <CheckerPanel class="lg:col-span-2" :level="level" :issue="current" :index="index" :total="issues.length" :empty="!text.trim()" :ignored="ignored.length" @step="step" @fix="fix" @ignore="ignore" @restore="ignored = []" />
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
import { computed, nextTick, ref } from 'vue';
import InlineNotice from '../components/InlineNotice.vue';
import CheckerEditor from '../components/language-checker/CheckerEditor.vue';
import CheckerPanel from '../components/language-checker/CheckerPanel.vue';
import { PageHeroPanel, PageSection, PageShell, PageSources, UiButton, UiCite } from '../components/ui';
import { useMediaQuery } from '../composables/useMediaQuery.js';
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
/** The id of an issue picked in the text or with Previous and Next */
const selected = ref(null);
/** Where to carry on from once an issue has been dealt with */
const position = ref(0);
const editor = ref(null);
const sideBySide = useMediaQuery('(min-width: 1024px)');
/** The keys of ignored issues, so ignoring one ignores the same words everywhere */
const ignored = ref([]);

const issues = computed(() => findIssues(text.value).filter(({ key }) => !ignored.value.includes(key)));
const index = computed(() => {
  const picked = issues.value.findIndex(({ id }) => id === selected.value);
  return picked >= 0 ? picked : Math.max(0, Math.min(position.value, issues.value.length - 1));
});
const current = computed(() => issues.value[index.value] ?? null);
const level = computed(() => readingLevel(text.value));

/** Beside a long text, scroll it to the words. Stacked, that would scroll the panel away. */
const reveal = async () => {
  await nextTick();
  if (sideBySide.value) editor.value?.reveal();
};
/** Previous and Next go round, so neither is ever a dead end */
const step = (by) => {
  selected.value = issues.value[(index.value + by + issues.value.length) % issues.value.length].id;
  reveal();
};
/** The next issue moves up into this one's place */
const carryOn = (change) => {
  position.value = index.value;
  change();
  selected.value = null;
  reveal();
};

const loadExample = () => {
  text.value = EXAMPLE_TEXT;
  selected.value = null;
  position.value = 0;
  ignored.value = [];
};
const fix = (issue) =>
  carryOn(() => {
    text.value = applyFix(text.value, issue);
  });
const ignore = (issue) =>
  carryOn(() => {
    ignored.value = [...ignored.value, issue.key];
  });
const copy = async () => {
  try {
    await navigator.clipboard.writeText(text.value);
    showNotice('Text copied', 'success');
  } catch {
    showNotice('Your browser blocked copying. Select the text and copy it yourself.', 'error');
  }
};
</script>
