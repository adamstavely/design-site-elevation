<template>
  <section class="further" :aria-labelledby="headingId">
    <div class="home-wash home-wash-up" aria-hidden="true"><div class="home-grid"></div></div>

    <!-- The hero's compass again, running off the corner. The first path is a solid backing, so the grid doesn't show through -->
    <div class="rose-clip">
      <svg class="rose" viewBox="-170 -170 340 340" aria-hidden="true" focusable="false">
        <path class="rose-backing" d="M-147 0V15A147 147 0 0 0 147 15V0A147 147 0 0 0-147 0Z" />
        <g class="rose-drawing">
          <path class="side" d="M-147 0V15A147 147 0 0 0 147 15V0Z" />
          <circle class="top" r="147" />
          <circle class="face" r="113" />
          <path class="pale" d="M97 0 19-19 0 0ZM0 97 19 19 0 0ZM-97 0-19 19 0 0Z" />
          <path class="facet" d="M97 0 19 19 0 0ZM0 97-19 19 0 0ZM-97 0-19-19 0 0Z" />
          <path class="north" d="M0-105-20-20 0 0Z" />
          <path class="north-facet" d="M0-105 20-20 0 0Z" />
          <circle class="hub" r="14.5" />
        </g>
      </svg>
    </div>

    <div class="home-wrap further-columns">
      <div>
        <h2 :id="headingId" class="text-lg font-semibold tracking-tight text-ink-strong">Go further</h2>
        <p class="mt-1 text-ink-secondary">Where would you like to go next?</p>
      </div>
      <div>
        <ul class="further-links">
          <li v-for="item in more" :key="item.to">
            <router-link :to="item.to" class="home-card further-card group">
              <SpotArt :name="item.art" size="lg" class="further-art" />
              <span class="home-card-title inline-flex items-center gap-1.5">{{ item.title }}<AppIcon name="arrow-right" class="text-base transition-transform group-hover:translate-x-1" /></span>
              <span class="home-card-body">{{ item.body }}</span>
            </router-link>
          </li>
        </ul>
        <div class="further-made">
          <p>
            Made with
            <svg class="heart" viewBox="0 0 24 24" role="img" aria-label="love"><path d="M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1.5A5 5 0 0 1 22 8c0 4-3 7.5-10 13z" /></svg>
            and 24px squares by the design system team
          </p>
          <p>Unifying the mission, by design.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useId } from 'vue';
import { AppIcon, SpotArt } from '../ui';
import { more } from './home-content.js';

/** The end of the homepage: four links beside the compass, on the hero's blue and grid fading back in */
const headingId = useId();
</script>

<style scoped>
.further {
  @apply relative pt-6 md:pt-7;
}
.further-columns {
  @apply grid gap-10;
}
.further-links {
  @apply grid sm:grid-cols-2 gap-5;
  grid-auto-rows: 1fr;
}
.further-card {
  @apply px-6 pt-5 pb-6;
}
/* The drawings are white tiles on a white card: the style guide's large shadow and the card's border lift them off it */
.further-art {
  @apply -ml-2.5 -mt-2 mb-1;
}
.further-art :deep(svg) {
  filter: drop-shadow(var(--app-shadow-lg));
}
.further-art :deep(.tile) {
  stroke: var(--home-edge);
}
.further-made {
  @apply flex flex-wrap justify-between gap-x-6 gap-y-2 pt-7 text-xs text-ink-secondary;
  padding-bottom: 13.5rem; /* below the desktop layout, the compass sits under the links */
}
.heart {
  @apply inline-block w-4 h-4 mx-0.5 align-text-bottom;
  fill: var(--home-ink);
}

/* Trims the compass to the page, but not the blue, which starts above this section */
.rose-clip {
  @apply absolute inset-0 overflow-hidden pointer-events-none;
  z-index: -1;
  zoom: 0.9;
}
.rose {
  @apply absolute;
  left: -4.375rem;
  bottom: -13.5rem;
  width: 26.875rem;
  height: 26.875rem;
}
.rose-backing {
  fill: var(--home-panel);
  stroke: var(--home-panel);
  stroke-width: 3;
}
.rose-drawing {
  opacity: 0.6;
  stroke-width: 3;
  stroke-linejoin: round;
}
.side {
  fill: var(--home-rose-side);
  stroke: var(--home-rose-edge);
}
.top {
  fill: var(--home-rose-top);
  stroke: var(--home-rose-edge);
}
.face {
  fill: var(--home-rose-face);
  stroke: var(--home-rose-mid);
}
.pale {
  fill: var(--home-rose-pale);
  stroke: var(--home-rose-mid);
}
.facet {
  fill: var(--home-rose-facet);
  stroke: var(--home-rose-mid);
}
.north {
  fill: var(--home-rose-ink);
  stroke: var(--home-rose-ink);
}
.north-facet {
  fill: var(--home-rose-facet);
  stroke: var(--home-rose-ink);
}
.hub {
  fill: var(--home-rose-top);
  stroke: var(--home-rose-ink);
}

@media (min-width: 1024px) {
  .further-columns {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr);
  }
  .further-made {
    padding-bottom: var(--app-launcher-clearance);
  }
  .rose {
    left: -8.5rem;
    bottom: -13.75rem;
    width: 31.25rem;
    height: 31.25rem;
  }
}
/* Full size only where it clears the links */
@media (min-width: 1400px) {
  .further-made {
    padding-bottom: 3.375rem;
  }
  .rose {
    left: -13rem;
    bottom: -22rem;
    width: 50rem;
    height: 50rem;
  }
}
</style>
