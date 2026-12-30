<template>
  <PageShell :breadcrumbs="false">
    <PageHeroPanel eyebrow="404 Page not found" title="We can’t find that page" spot="site/off-the-map">
      <template #lead>
        There’s nothing at <MissingAddress :address="route.path" />{{ ' ' }}
        <template v-if="matches.length">but it looks a lot like {{ matches.length === 1 ? 'this one' : 'one of these' }}.</template>
        <template v-else>It may have moved, or the address may have a typo.</template>
      </template>
      <template #actions>
        <template v-if="matches.length">
          <UiButton :to="matches[0].to" variant="primary" trailing-icon="arrow-right">Go to {{ matches[0].title }}</UiButton>
          <UiButton to="/" icon="house">Go home</UiButton>
        </template>
        <template v-else>
          <UiButton to="/" variant="primary" icon="house">Go home</UiButton>
          <UiButton icon="search" @click="focusSearch">Search the design system</UiButton>
        </template>
      </template>
    </PageHeroPanel>

    <NotFoundHelp :matches="matches" :popular="popular">
      <template #report>
        <UiButton :to="{ path: '/feedback', query: { 'broken-link': route.path } }" icon="flag">Report a broken link</UiButton>
      </template>
    </NotFoundHelp>
  </PageShell>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import MissingAddress from '../components/not-found/MissingAddress.vue';
import NotFoundHelp from '../components/not-found/NotFoundHelp.vue';
import { PageHeroPanel, PageShell, UiButton } from '../components/ui';
import { canAccessPath } from '../router/rbacGuards.js';
import { buildSearchIndex } from '../router/searchIndex.js';
import { closestPages } from '../utils/closestPages.js';
import { spotFor } from '../utils/pageSpots.js';

const route = useRoute();
// Admin pages are only suggested for an admin address
const pages = buildSearchIndex(useRouter()).filter((page) => canAccessPath(page.path) && (route.path.startsWith('/admin') || !page.path.startsWith('/admin')));

const matches = computed(() =>
  closestPages(route.path, pages).map((page) => ({
    title: page.title,
    body: page.description,
    to: page.path,
    address: page.path,
    spot: spotFor(page.path),
    icon: page.icon,
  })),
);

// The search box lives in the top bar on every page. On phones it is behind a
// button, so ask the top bar to open it; where it is visible, focus it now.
const focusSearch = () => {
  window.dispatchEvent(new CustomEvent('open-top-search'));
  document.querySelector('input[aria-label="Search design system"]')?.focus();
};

const popular = [
  { title: 'Getting started', to: '/getting-started', spot: 'site/getting-started', body: 'Learn the basics and start building' },
  { title: 'Components', to: '/components', spot: 'foundations/components', body: 'Every component, with docs and code' },
  { title: 'Tokens', to: '/tokens', spot: 'foundations/tokens', body: 'Color, type, spacing and more' },
  { title: 'Patterns', to: '/patterns', spot: 'foundations/patterns', body: 'Answers to problems that keep coming up' },
  { title: 'Guidelines', to: '/guidelines', spot: 'site/guidelines', body: 'Accessibility, content and visual design' },
  { title: 'Tools', to: '/tools', spot: 'site/tools', body: 'Generators, converters and checkers' },
];
</script>
