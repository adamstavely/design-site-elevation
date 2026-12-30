<template>
  <DocDemo :label="labels[size]">
    <div class="site">
      <div class="bar"><strong>Field office</strong><span class="on">Reports</span><span>Visits</span><span v-if="size === 'large'" class="search"><AppIcon name="search" />Search</span></div>
      <p v-if="size === 'large'" class="crumbs">Home › Reports › Site visits</p>
      <div class="body" :class="{ wide: size === 'small' }">
        <div v-if="size !== 'small'" class="menu"><span>Reports</span><span class="on">Site visits</span><span>People</span><span>Settings</span></div>
        <div><i class="title"></i><i></i><i class="short"></i></div>
      </div>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** The menus a site needs at three sizes: small, medium or large */
defineProps({ size: { type: String, default: 'medium' } });
const labels = {
  small: 'A small site with only a main menu.',
  medium: 'A site with a main menu at the top and a section menu at the left, with the current page marked in both.',
  large: 'A large site with a main menu, search, breadcrumbs and a section menu.',
};
</script>

<style scoped>
.site { max-width: 320px; margin: 0 auto; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); font-size: 12px; color: var(--tc-text-secondary); }
.bar { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; padding: 10px 14px; border-bottom: 1px solid var(--app-border); }
strong { color: var(--tc-text-strong); }
.on { font-weight: 600; color: var(--tc-accent-text); }
.search { display: flex; align-items: center; gap: 4px; margin-left: auto; padding: 1px 8px; border: 1px solid var(--tc-border-control); border-radius: var(--tc-radius-full); }
.search .app-icon { font-size: 12px; }
.crumbs { padding: 8px 14px 0; }
.body { display: grid; grid-template-columns: 92px minmax(0, 1fr); gap: 14px; padding: 12px 14px; min-height: 104px; }
.wide { grid-template-columns: 1fr; }
.menu { display: grid; align-content: start; gap: 2px; }
.menu span { padding: 3px 8px; border-radius: var(--app-radius-md); }
.menu .on { background: var(--tc-accent-subtle); }
i { display: block; height: 6px; margin: 7px 0; border-radius: 3px; background: var(--tc-fill-strong); }
.title { width: 70%; height: 10px; background: var(--tc-text-muted); }
.short { width: 84%; }
</style>
