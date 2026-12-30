<template>
  <section v-if="hero" aria-labelledby="doc-hero-title" class="doc-hero" :class="{ 'doc-hero--grid': hero.grid !== false }">
    <div class="doc-hero__text">
      <p v-if="hero.eyebrow" class="doc-hero__eyebrow">{{ hero.eyebrow }}</p>
      <h1 id="doc-hero-title" class="doc-hero__title" :class="{ 'doc-hero__title--long': title.length > 19 }">{{ title }}</h1>
      <p v-if="hero.description || $slots.lead" class="doc-hero__lead"><slot name="lead">{{ hero.description }}</slot></p>
      <ul v-if="hasMeta" class="doc-hero__meta" aria-label="About this page">
        <li v-if="hero.status" class="doc-hero__chip" :class="`doc-hero__chip--${statusTone}`">{{ hero.status }}</li>
        <li v-for="badge in hero.badges" :key="badge" class="doc-hero__chip">{{ badge }}</li>
        <li v-if="updated">Updated <time :datetime="hero.updated">{{ updated }}</time></li>
        <li v-if="hero.owner">{{ hero.owner }}</li>
        <li v-if="hero.readingMinutes" class="doc-hero__time">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false">
            <circle cx="12" cy="13" r="8" />
            <path d="M12 9v4l2.5 2M10 2h4M12 2v3" />
          </svg>
          {{ hero.readingMinutes }} min read
        </li>
      </ul>
      <div v-if="$slots.actions" class="doc-hero__actions"><slot name="actions" /></div>
    </div>
    <DocSpot v-if="hero.spot" :name="hero.spot" class="doc-hero__spot" />
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useData } from 'vitepress';
import DocSpot from './DocSpot.vue';

/**
 * The page hero, from the page's "::: hero" block (plugin.js puts it in
 * frontmatter.hero). Shown in the doc-before slot of the theme's Layout. A page
 * without Markdown (DocNotFound.vue) passes `content` instead.
 */
const props = defineProps({ content: { type: Object, default: null } });
const { frontmatter, page } = useData();
const hero = computed(() => props.content ?? frontmatter.value.hero ?? null);
const title = computed(() => {
  const words = hero.value?.title || frontmatter.value.title || page.value.title || '';
  // A short last word, like "AI", stays with the word before it
  return words.replace(/ (\S{1,3})$/, '\u00a0$1');
});

const TONES = { stable: 'success', beta: 'violet', experimental: 'violet', deprecated: 'warning', draft: 'neutral' };
const statusTone = computed(() => TONES[hero.value?.status?.toLowerCase()] ?? 'neutral');

const updated = computed(() => {
  const d = hero.value?.updated;
  if (!d) return '';
  const date = new Date(`${d}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? d : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
});
const hasMeta = computed(() => {
  const h = hero.value;
  return h && (h.status || h.badges?.length || h.updated || h.owner || h.readingMinutes);
});
</script>

<style scoped>
/* The hero's text and grid keep their approved colors, set here. Its background
   and border are the same tokens as every other blue card. Every blue hero is the
   same height, with room for two lines of title and two of text. Sizes match the
   app's PageHeroPanel.vue: change both together. */
.doc-hero {
  --tc-accent-text: light-dark(#2f5ea8, #9dbcf0);
  --app-hero-grid-minor: light-dark(rgba(47, 94, 168, 0.07), rgba(157, 188, 240, 0.06));
  --app-hero-grid-major: light-dark(rgba(47, 94, 168, 0.14), rgba(157, 188, 240, 0.12));
  --tc-text-strong: light-dark(#000000, #ffffff);
  --tc-text-secondary: light-dark(rgba(0, 0, 0, 0.68), rgba(255, 255, 255, 0.66));
  --tc-text-muted: light-dark(rgba(0, 0, 0, 0.56), rgba(255, 255, 255, 0.52));
  --tc-border-default: light-dark(rgba(0, 0, 0, 0.06), rgba(255, 255, 255, 0.08));
  --tc-status-success-fg: light-dark(var(--tc-green-600), var(--tc-green-300));
  --tc-status-success-bg: light-dark(rgba(0, 164, 51, 0.1), rgba(0, 240, 74, 0.12));
  --tc-status-warning-fg: light-dark(var(--tc-amber-600), var(--tc-amber-300));
  --tc-status-warning-bg: light-dark(rgba(255, 156, 0, 0.16), rgba(251, 106, 0, 0.15));
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 24px;
  margin-bottom: 32px;
  box-sizing: border-box;
  min-height: 296px;
  padding: 24px 36px;
  border-radius: var(--tc-radius-3xl, 20px);
  border: 1px solid var(--app-accent-border);
  background: var(--tc-accent-subtle);
}
/* The blueprint grid, layered on the panel and fading out toward the text */
.doc-hero--grid::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  --cell: var(--app-hero-grid-cell, 1.5rem);
  background-image:
    linear-gradient(to right, var(--app-hero-grid-major) 1px, transparent 1px),
    linear-gradient(to bottom, var(--app-hero-grid-major) 1px, transparent 1px),
    linear-gradient(to right, var(--app-hero-grid-minor) 1px, transparent 1px),
    linear-gradient(to bottom, var(--app-hero-grid-minor) 1px, transparent 1px);
  background-size: calc(var(--cell) * 5) calc(var(--cell) * 5), calc(var(--cell) * 5) calc(var(--cell) * 5), var(--cell) var(--cell), var(--cell) var(--cell);
  mask-image: radial-gradient(ellipse 80% 90% at 70% 40%, #000 30%, transparent 85%);
}
.doc-hero__eyebrow {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--tc-accent-text);
}
.doc-hero__title {
  margin: 12px 0 10px;
  padding: 0;
  border: 0;
  font-family: var(--app-font-display, var(--tc-font-sans));
  font-size: clamp(36px, 5vw, 52px);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: var(--tc-text-strong);
}
/* In a page's column, a name too long for one line is smaller */
@container (max-width: 900px) {
  .doc-hero__title--long { font-size: clamp(32px, 4vw, 40px); }
}
.doc-hero__lead {
  margin: 0;
  max-width: 60ch;
  font-size: 18px;
  line-height: 1.55;
  color: var(--tc-text-secondary);
}
.doc-hero__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
  font-size: 13px;
  color: var(--tc-text-muted);
}
.doc-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}
.doc-hero__chip {
  padding: 3px 10px;
  border-radius: var(--tc-radius-full);
  background: var(--tc-surface-raised);
  box-shadow: inset 0 0 0 1px var(--tc-border-default);
  font-weight: 600;
  color: var(--tc-text-secondary);
}
.doc-hero__chip--success { background: var(--tc-status-success-bg); color: var(--tc-status-success-fg); box-shadow: none; }
.doc-hero__chip--violet { background: var(--tc-tone-violet-bg); color: var(--tc-tone-violet-fg); box-shadow: none; }
.doc-hero__chip--warning { background: var(--tc-status-warning-bg); color: var(--tc-status-warning-fg); box-shadow: none; }
.doc-hero__time {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.doc-hero__time svg {
  width: 14px;
  height: 14px;
}
.doc-hero__spot {
  width: 190px;
  height: 190px;
}
/* In a tablet's narrow column, a smaller drawing leaves the words enough room */
@container (max-width: 640px) {
  .doc-hero__spot {
    width: 120px;
    height: 120px;
  }
  .doc-hero__lead {
    font-size: 16px;
    line-height: 1.5;
  }
}
@media (max-width: 640px) {
  .doc-hero {
    grid-template-columns: 1fr;
    min-height: 0;
    padding: 24px;
  }
  .doc-hero__spot {
    display: none;
  }
}
</style>
