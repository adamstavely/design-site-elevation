<template>
  <main class="doc-not-found">
    <DocHero :content="{ eyebrow: '404 Page not found', title: 'We can’t find that page', spot: 'site/off-the-map' }">
      <template #lead>
        <template v-if="address">There’s nothing at <MissingAddress :address="address" />{{ ' ' }}</template>
        <template v-else>There’s nothing at this address.{{ ' ' }}</template>
        <template v-if="matches.length">but it looks a lot like {{ matches.length === 1 ? 'this one' : 'one of these' }}.</template>
        <template v-else>It may have moved, or the address may have a typo.</template>
      </template>
      <template #actions>
        <UiButton v-if="matches.length" :href="matches[0].href" variant="primary" trailing-icon="arrow-right">Go to {{ matches[0].title }}</UiButton>
        <UiButton :href="withBase('/')" :variant="matches.length ? 'secondary' : 'primary'" icon="house">Go to Guidelines</UiButton>
      </template>
    </DocHero>

    <NotFoundHelp :matches="matches" :popular="popular">
      <template #report>
        <UiButton :href="reportHref" target="_self" icon="flag">Report a broken link</UiButton>
      </template>
    </NotFoundHelp>
  </main>
</template>

<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import { useData, useRoute, withBase } from 'vitepress';
import MissingAddress from '../../../src/components/not-found/MissingAddress.vue';
import NotFoundHelp from '../../../src/components/not-found/NotFoundHelp.vue';
import UiButton from '../../../src/components/ui/UiButton.vue';
import { closestPages } from '../../../src/utils/closestPages.js';
import DocHero from './design-blocks/DocHero.vue';
import { data as pages } from './pages.data.js';

/** This site's "page not found". The app's is views/NotFound.vue; below the hero they are the same. */
const { site, theme } = useData();
const route = useRoute();

// Every missing address gets the one 404.html, so the address is only known in the browser
const address = ref('');
const readAddress = async () => {
  address.value = decode(window.location.pathname);
  // VitePress titles this page "404"
  await nextTick();
  document.title = `Page not found | ${site.value.title}`;
};
onMounted(readAddress);
watch(() => route.path, readAddress, { flush: 'post' });

function decode(path) {
  try {
    return decodeURI(path);
  } catch {
    return path;
  }
}

const hrefFor = (path) => withBase(path.endsWith('/index') ? path.replace(/index$/, '') : `${path}.html`);
const localPath = computed(() => `/${address.value.replace(site.value.base, '')}`);
const matches = computed(() =>
  (address.value ? closestPages(localPath.value, pages) : []).map((page) => ({
    title: page.title,
    body: page.description,
    href: hrefFor(page.path),
    address: hrefFor(page.path).replace(/\.html$/, ''),
    spot: page.spot,
  })),
);

const reportHref = computed(() => `${theme.value.appUrl || ''}/feedback?broken-link=${encodeURIComponent(address.value)}`);

const popular = [
  { title: 'Colors', href: withBase('/colors.html'), spot: 'foundations/colors', body: 'What each color is for' },
  { title: 'Typography', href: withBase('/typography.html'), spot: 'foundations/typography', body: 'Sizes, weights and headings' },
  { title: 'Accessibility', href: withBase('/accessibility.html'), spot: 'foundations/accessibility', body: 'Make it work for everyone' },
  { title: 'Voice and tone', href: withBase('/voice-and-tone.html'), spot: 'site/voice-and-tone', body: 'How we sound, and when' },
  { title: 'Components', href: withBase('/components.html'), spot: 'foundations/components', body: 'When to use each one' },
  { title: 'Patterns', href: withBase('/patterns.html'), spot: 'foundations/patterns', body: 'Answers to problems that keep coming up' },
];
</script>

<style>
/* The app's components expect its reset, where a border is solid once it has a width. This site doesn't load it. */
:where(.doc-not-found *) {
  border-width: 0;
  border-style: solid;
}
</style>

<style scoped>
.doc-not-found {
  max-width: 72rem;
  margin: 0 auto;
  padding: 40px;
  box-sizing: border-box;
}
@media (max-width: 640px) {
  .doc-not-found {
    padding: 24px 16px;
  }
}
</style>
