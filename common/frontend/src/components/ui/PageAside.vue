<template>
  <div class="page-guide">
    <div class="page-guide-column"><slot /></div>
    <aside class="page-aside" aria-label="About this page">
      <nav v-if="sections.length" class="page-aside-toc" aria-labelledby="page-aside-toc-title">
        <p id="page-aside-toc-title" class="page-aside-title">On this page</p>
        <ul class="page-aside-list">
          <li v-for="section in sections" :key="section.id">
            <router-link :to="{ hash: `#${section.id}` }" replace class="page-aside-link" :aria-current="section.id === (reading || current) ? 'location' : undefined" @click="read(section.id)">{{ section.title }}</router-link>
          </li>
        </ul>
      </nav>
      <nav v-if="related.length" class="page-aside-related" aria-labelledby="page-aside-related-title">
        <p id="page-aside-related-title" class="page-aside-title">Related</p>
        <ul>
          <li v-for="page in related" :key="page.to"><router-link :to="page.to" class="page-aside-related-link">{{ page.label }}</router-link></li>
        </ul>
      </nav>
    </aside>
  </div>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';

/**
 * A guide's reading column with "On this page" and Related beside it, like
 * the guidance site's pages. Put the hero and GuideSections in the slot. Under
 * 1280px, Related follows the page and "On this page" is left out.
 */
const props = defineProps({
  /** The page's sections: { id, title }, in order */
  sections: { type: Array, default: () => [] },
  /** Other pages: { to, label } */
  related: { type: Array, default: () => [] },
  /** The id of the section being read, when the page keeps track of it. Otherwise it's worked out here */
  reading: { type: String, default: '' },
});

const current = ref('');
const seen = new Set();
let observer = null;

// The section being read is the first one in view
const watchSections = async () => {
  observer?.disconnect();
  seen.clear();
  current.value = props.sections[0]?.id ?? '';
  await nextTick();
  if (typeof IntersectionObserver === 'undefined') return;
  observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) seen[isIntersecting ? 'add' : 'delete'](target.id);
      current.value = props.sections.find((s) => seen.has(s.id))?.id ?? current.value;
    },
    { rootMargin: '-15% 0px -60% 0px' },
  );
  for (const { id } of props.sections) {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  }
};
onMounted(watchSections);
watch(() => props.sections, watchSections);
onBeforeUnmount(() => observer?.disconnect());

/** The router scrolls to the section. Move the keyboard there too */
const read = (id) => {
  document.getElementById(id)?.focus({ preventScroll: true });
};
</script>

<style scoped>
.page-guide {
  @apply flex flex-col xl:flex-row gap-10 xl:gap-14;
}
.page-guide-column {
  @apply flex-1 min-w-0;
}
/* The guidance site's column: 760px of reading beside a 220px side nav */
@media (min-width: 1280px) {
  .page-guide-column {
    max-width: 760px;
  }
  .page-aside {
    width: 220px;
  }
}
.page-aside {
  @apply shrink-0 xl:sticky xl:top-24 xl:self-start xl:pt-6;
}
/* The page scrolls with the window, but the shell's boxes hide their overflow,
   which would stop the side nav from staying in view. On these pages they clip
   it sideways only. */
:global(main:has(.page-guide)),
:global(.page-shell > .page-main:has(.page-guide)),
:global(.page-main > :has(.page-guide)) {
  overflow-x: clip;
  min-width: 0;
  overflow-y: visible;
}
.page-aside-toc {
  @apply hidden xl:block mb-8;
}
.page-aside-title {
  @apply text-xs font-semibold text-ink-secondary;
}
.page-aside-list {
  @apply mt-3 border-l-2 border-line;
}
.page-aside-link {
  @apply block -ml-0.5 border-l-2 border-transparent px-3 py-1.5 text-base text-ink-secondary hover:text-ink-strong;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 outline-focus;
}
.page-aside-link[aria-current] {
  @apply border-accent font-semibold text-link;
}
.page-aside-related {
  @apply rounded-card bg-surface-sunken p-4;
}
.page-aside-related ul {
  @apply mt-2 flex flex-col gap-1;
}
.page-aside-related-link {
  @apply inline-block py-1 text-base text-link hover:underline underline-offset-4 rounded-control;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus;
}
</style>
