<template>
  <div class="roles home-paper">
    <div class="roles-tabs" role="tablist" aria-label="Your role" aria-orientation="vertical">
      <button
        v-for="(item, index) in roles"
        :id="tabId(item.id)"
        :key="item.id"
        ref="tabs"
        type="button"
        role="tab"
        class="roles-tab"
        :aria-selected="item.id === role.id"
        :aria-controls="panelId"
        :tabindex="item.id === role.id ? 0 : -1"
        @click="selected = index"
        @keydown="onKey($event, index)"
      >
        <span class="roles-tab-title">{{ item.title }}</span>
        <span class="roles-tab-body">{{ item.body }}</span>
      </button>
    </div>

    <div :id="panelId" role="tabpanel" :aria-labelledby="tabId(role.id)">
      <div :key="role.id" class="roles-panel">
        <SpotArt :name="role.art" size="xl" class="mx-auto" />
        <div class="min-w-0">
          <h3 class="roles-heading">{{ role.heading }}</h3>
          <ul>
            <li v-for="(link, index) in role.links" :key="link.to" class="last:w-fit">
              <router-link :to="link.to" class="roles-link group">
                <SpotArt :name="link.art" class="roles-link-art" />
                <span class="min-w-0">
                  <span class="roles-link-title">{{ link.title }}</span>
                  <span class="roles-link-body">{{ link.body }}</span>
                </span>
              </router-link>
              <!-- In the last row, so its arrow ends where that row's text ends -->
              <UiButton v-if="index === role.links.length - 1" variant="ghost" :to="role.cta.to" trailing-icon="arrow-right" class="roles-cta">{{ role.cta.label }}</UiButton>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, ref, useId } from 'vue';
import { SpotArt, UiButton } from '../ui';
import { roles } from './home-content.js';

/** Pick a role on the left, see where to start on the right. A set of tabs: arrow keys, Home and End move between roles. */
const selected = ref(0);
const role = computed(() => roles[selected.value]);

const base = useId();
const tabId = (id) => `${base}-${id}`;
const panelId = `${base}-panel`;

const tabs = ref([]);
const onKey = async (event, index) => {
  const last = roles.length - 1;
  const next = {
    ArrowDown: index === last ? 0 : index + 1,
    ArrowRight: index === last ? 0 : index + 1,
    ArrowUp: index === 0 ? last : index - 1,
    ArrowLeft: index === 0 ? last : index - 1,
    Home: 0,
    End: last,
  }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  selected.value = next;
  await nextTick();
  tabs.value[next]?.focus();
};
</script>

<style scoped>
.roles {
  @apply grid overflow-hidden border;
  border-color: var(--home-edge);
  border-radius: var(--app-radius-xl);
}
.roles-tabs {
  @apply flex flex-col gap-1.5 p-4 bg-surface border-b;
  border-color: var(--home-edge);
}
.roles-tab {
  @apply flex-1 px-4 py-3.5 rounded-tile border border-solid border-transparent text-left transition-colors hover:bg-surface-sunken;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus;
}
.roles-tab[aria-selected='true'] {
  border-color: var(--home-edge);
  background: var(--home-panel);
}
.roles-tab-title {
  @apply block text-md font-semibold text-ink-strong;
}
.roles-tab[aria-selected='true'] .roles-tab-title {
  @apply text-accent-text;
}
.roles-tab-body {
  @apply block mt-1 text-sm text-ink-secondary;
}
.roles-panel {
  @apply grid items-center gap-5 p-7;
  animation: roles-in var(--tc-duration-slow) ease both;
}
.roles-heading {
  @apply mb-2 ml-2 text-lg font-semibold tracking-tight text-ink-strong;
}
.roles-link {
  @apply flex items-center gap-3 p-2 rounded-tile;
  @apply focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus;
}
/* The drawings have empty space around them: draw them large, and let that space overlap the row */
.roles-link .roles-link-art {
  @apply w-20 h-20 -my-3 -ml-3 -mr-2;
}
.roles-link-title {
  @apply block font-medium leading-snug text-ink-strong transition-colors group-hover:text-link;
}
.roles-link-body {
  @apply block text-sm leading-snug text-ink-secondary;
}
/* A ghost button in link blue; the negative margin takes its own padding off, so the arrow lines up with the text above */
.roles .roles-cta.roles-cta {
  @apply flex w-fit ml-auto mt-3 text-link;
  margin-right: calc(0.5rem - 0.75rem - 1px);
}
@media (min-width: 1024px) {
  .roles {
    grid-template-columns: 20rem minmax(0, 1fr);
  }
  /* Puts a grid line exactly under the divider (the 15th line, 1px inside the 20rem column) */
  .roles::before {
    background-position-x: calc(20rem - 1px - var(--app-hero-grid-cell) * 15);
  }
  .roles-tabs {
    @apply border-b-0 border-r;
  }
  .roles-panel {
    @apply h-full;
    grid-template-columns: auto minmax(0, 1fr);
  }
}
@keyframes roles-in {
  from {
    opacity: 0;
    transform: translateY(0.375rem);
  }
}
@media (prefers-reduced-motion: reduce) {
  .roles-panel {
    animation: none;
  }
}
</style>
