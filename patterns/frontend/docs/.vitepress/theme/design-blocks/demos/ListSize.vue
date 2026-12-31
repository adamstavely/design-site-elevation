<template>
  <DocDemo :label="screen.label">
    <div class="list md-example">
      <SearchField v-if="screen.search" :text="screen.search" clear />
      <div v-if="screen.ticks" class="ticks"><CheckLine v-for="[name, count, on] in screen.ticks" :key="name" :on="on" :count="count">{{ name }}</CheckLine></div>
      <p v-if="screen.tags" class="tags"><FilterTag v-for="tag in screen.tags" :key="tag">{{ tag }}</FilterTag></p>
      <p class="head"><strong>{{ screen.total }}</strong><span>{{ screen.order }}</span></p>
      <PermitResults :count="screen.rows" />
      <p v-if="screen.pages" class="pages"><AppIcon name="chevron-left" />{{ screen.pages }}<AppIcon name="chevron-right" /></p>
    </div>
  </DocDemo>
</template>

<script setup>
import { computed } from 'vue';
import CheckLine from './CheckLine.vue';
import DocDemo from './DocDemo.vue';
import FilterTag from './FilterTag.vue';
import PermitResults from './PermitResults.vue';
import SearchField from './SearchField.vue';

/** What a list needs at each length: short, medium, long or huge */
const props = defineProps({ size: { type: String, required: true } });
const screens = {
  short: { total: '8 permits', order: 'Newest first', rows: 3, label: 'A short list: 8 permits, newest first. There’s no search box and no filters.' },
  medium: { search: 'deck', ticks: [['Open', 9, true], ['Closed', 31]], total: '9 permits', order: 'Newest first', rows: 2, label: 'A list with a search box, and one filter for Open or Closed. It says 9 permits, newest first.' },
  long: { search: 'deck', tags: ['Open', '2026'], total: '64 permits', order: 'Newest first', rows: 2, pages: '1 of 4', label: 'A list with a search box, and two filters that are on, Open and 2026. It says 64 permits, newest first, page 1 of 4.' },
  huge: { search: 'deck', tags: ['Denver', 'Open', '2026'], total: '1,204 permits', order: 'Best match first', rows: 2, pages: '1 of 61', label: 'A list with a search box, and three filters that are on: Denver, Open and 2026. It says 1,204 permits, best match first, page 1 of 61.' },
};
const screen = computed(() => screens[props.size]);
</script>

<style scoped>
.list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; width: 100%; max-width: 300px; box-sizing: border-box; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
.ticks { display: grid; gap: 4px; }
.tags { display: flex; flex-wrap: wrap; gap: 6px; }
.head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 10px; color: var(--tc-text-secondary); }
strong { font-weight: 600; color: var(--tc-text-strong); }
.pages { display: flex; align-items: center; justify-content: center; gap: 8px; padding-top: 8px; border-top: 1px solid var(--app-border); }
.pages .app-icon { font-size: 15px; }
</style>
