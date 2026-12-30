<template>
  <PageShell>
    <PageAside :sections="sections" :related="related">
      <PageHeroPanel eyebrow="Component" :title="page.title" :lead="page.lead" :spot="page.spot">
        <template #actions>
          <p class="facts">
            <UiPill v-if="status" :tone="status.tone">{{ status.label }}</UiPill>
            <UiPill v-if="versions.length">Version {{ versions[0].version }}</UiPill>
            <PageReadingTime :minutes="page.minutes" />
          </p>
        </template>
      </PageHeroPanel>

      <PageKeyPoints :points="page.key" />

      <GuideSection v-if="page.tryIt" id="try" title="Try it" description="Change the settings, then copy the code." divided>
        <ComponentTryIt :title="page.title" :try-it="page.tryIt" />
      </GuideSection>

      <GuideSection id="anatomy" :title="page.anatomy.title" description="The numbers match: the part, and the code behind it." divided>
        <CodeAnatomy :code="page.anatomy.code" :notes="page.anatomy.notes">
          <component :is="page.anatomy.picture" />
          <p class="sr-only">{{ page.anatomy.alt }}</p>
        </CodeAnatomy>
      </GuideSection>

      <GuideSection v-if="page.kinds" id="kinds" title="Kinds" divided>
        <ComponentKinds :kinds="page.kinds" />
      </GuideSection>

      <GuideSection id="states" title="States, one by one" divided>
        <PatternMoments :moments="page.states" grid>
          <template #picture="{ moment }"><ComponentPicture :picture="moment.picture" /></template>
        </PatternMoments>
      </GuideSection>

      <GuideSection id="easy-to-get-wrong" title="Easy to get wrong" divided>
        <div class="grid sm:grid-cols-2 gap-4">
          <UiDoDont v-for="tone in ['do', 'dont']" :key="tone" :tone="tone">
            <template #example><ComponentPicture :picture="page[tone].picture" /></template>
            {{ page[tone].text }}
          </UiDoDont>
        </div>
      </GuideSection>

      <GuideSection id="settings" title="Settings" divided>
        <UiTable :caption="`Settings for ${page.title}`" bordered>
          <thead>
            <tr><th scope="col">Name</th><th scope="col">Type</th><th scope="col">What it’s for</th></tr>
          </thead>
          <tbody>
            <tr v-for="setting in page.settings" :key="setting.name">
              <th scope="row"><UiCode>{{ setting.name }}</UiCode></th>
              <td><PatternText :text="setting.type" /></td>
              <td><PatternText :text="setting.text" /></td>
            </tr>
          </tbody>
        </UiTable>
      </GuideSection>

      <GuideSection id="choose" title="Is this the one you need?" divided>
        <PatternChoices :choices="page.choices" />
      </GuideSection>

      <GuideSection id="everyone" title="Make it work for everyone" divided>
        <EveryoneRows :items="page.everyone">
          <template #default="{ item }"><PatternText :text="item.body" /><UiCite v-if="item.cite" :number="item.cite" :again="item.again" /></template>
        </EveryoneRows>
      </GuideSection>

      <GuideSection id="ship" title="Before you ship" divided>
        <ShipList :items="page.ship" />
      </GuideSection>

      <GuideSection v-if="versions.length" id="changes" title="What’s changed" divided>
        <ComponentChanges :versions="versions.slice(0, 3)" />
      </GuideSection>

      <GuideSection v-if="files.length" id="files" title="Get the files" divided>
        <ComponentFiles :files="files" />
      </GuideSection>

      <PageSources v-if="page.sources.length" :sources="page.sources" guide />
      <PagePager class="mt-14" :previous="COMPONENT_LINKS[place - 1]" :next="COMPONENT_LINKS[place + 1]" />
    </PageAside>
  </PageShell>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import ComponentChanges from '../components/component-page/ComponentChanges.vue';
import ComponentFiles from '../components/component-page/ComponentFiles.vue';
import ComponentKinds from '../components/component-page/ComponentKinds.vue';
import ComponentPicture from '../components/component-page/ComponentPicture.vue';
import ComponentTryIt from '../components/component-page/ComponentTryIt.vue';
import CodeAnatomy from '../components/patterns/CodeAnatomy.vue';
import PatternChoices from '../components/patterns/PatternChoices.vue';
import PatternMoments from '../components/patterns/PatternMoments.vue';
import PatternText from '../components/patterns/PatternText.vue';
import ShipList from '../components/patterns/ShipList.vue';
import { EveryoneRows, GuideSection, PageAside, PageHeroPanel, PageKeyPoints, PagePager, PageReadingTime, PageShell, PageSources, UiCite, UiCode, UiDoDont, UiPill, UiTable } from '../components/ui';
import { useComponentChangelog } from '../composables/useComponentChangelog.js';
import { useComponentFiles } from '../composables/useComponentFiles.js';
import { useComponentStatus } from '../composables/useComponentPatternStatus.js';
import { COMPONENT_LINKS, componentPageForSlug } from '../data/componentPages.js';

/**
 * A component's page (/components/<slug>), the same sections in the same order
 * for every component. What it says is in data/components/. Its status, versions
 * and files come from the server, and are left out when there are none.
 * COMPONENT_TEMPLATE_GUIDE.md says how to add one.
 */
const slug = useRoute().path.split('/').filter(Boolean).pop();
const page = componentPageForSlug(slug);
const place = COMPONENT_LINKS.findIndex(({ to }) => to === `/components/${slug}`);

const status = useComponentStatus(page.id);
const { versions } = useComponentChangelog(page.id);
const files = useComponentFiles(page.id);

const sections = computed(() =>
  [
    page.tryIt && { id: 'try', title: 'Try it' },
    { id: 'anatomy', title: page.anatomy.title },
    page.kinds && { id: 'kinds', title: 'Kinds' },
    { id: 'states', title: 'States, one by one' },
    { id: 'easy-to-get-wrong', title: 'Easy to get wrong' },
    { id: 'settings', title: 'Settings' },
    { id: 'choose', title: 'Is this the one you need?' },
    { id: 'everyone', title: 'Make it work for everyone' },
    { id: 'ship', title: 'Before you ship' },
    versions.value.length && { id: 'changes', title: 'What’s changed' },
    files.value.length && { id: 'files', title: 'Get the files' },
    page.sources.length && { id: 'sources', title: 'Sources' },
  ].filter(Boolean),
);

const related = [...page.related, { to: '/components/status', label: 'Component status' }];
</script>

<style scoped>
.facts {
  @apply flex flex-wrap items-center gap-2.5;
}
</style>
