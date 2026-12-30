<template>
  <DocDemo plain :label="tasks[kind]">
    <div class="tray">
      <template v-if="kind === 'find'"><p class="search"><AppIcon name="search" />harbor</p><p class="sheet line"><span><mark>Harbor</mark> market</span></p></template>
      <div v-else-if="kind === 'compare'" class="sheet"><p v-for="[name, fee] in permits" :key="name" class="line"><span>{{ name }}</span><strong>{{ fee }}</strong></p></div>
      <div v-else-if="kind === 'change'" class="sheet edit"><FieldBox label="Due date" value="May 4" focused /><p class="actions"><UiButton size="sm" variant="primary">Save</UiButton><UiButton size="sm">Cancel</UiButton></p></div>
      <div v-else-if="kind === 'several'" class="sheet"><p class="line picked"><strong>2 selected</strong><UiButton size="sm" variant="primary">Approve 2</UiButton></p><p v-for="[name] in permits.slice(0, 2)" :key="name" class="line"><AppIcon name="square-check" /><span>{{ name }}</span></p></div>
      <div v-else class="cards"><PermitCard name="Main Street café" icon="coffee" status="Approved" tone="success" /><PermitCard name="Harbor market" icon="store" status="Waiting" tone="warning" /></div>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import FieldBox from './FieldBox.vue';
import PermitCard from './PermitCard.vue';

/** One thing people do with a set of permits: find, compare, change, several or browse */
defineProps({ kind: { type: String, required: true } });
const permits = [['Main Street café', '$420'], ['Harbor market', '$1,150'], ['Elm Street fair', '$85']];
const tasks = {
  find: 'A search for “harbor” finds Harbor market, with the match highlighted.',
  compare: 'Three permits and their fees, lined up on the right: $420, $1,150 and $85.',
  change: 'A small form for the due date, May 4, with Save and Cancel.',
  several: 'Two permits are ticked. A bar says 2 selected, with a button: Approve 2.',
  browse: 'Two cards, each with a picture, a name and a status.',
};
</script>

<style scoped>
.tray { display: grid; gap: 8px; padding: 14px; border: 1px solid var(--app-border); border-radius: var(--app-radius-lg); background: var(--tc-surface-sunken); font-size: 13px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.sheet { overflow: hidden; border: 1px solid var(--app-border); border-radius: var(--app-radius-md); background: var(--tc-surface-raised); }
.line { display: flex; align-items: center; gap: 8px; padding: 6px 10px; }
.line + .line { border-top: 1px solid var(--app-border); }
.line > :first-child:not(.app-icon) { flex: 1; }
.line .app-icon { font-size: 16px; color: var(--tc-accent-text); }
.line > strong { font-variant-numeric: tabular-nums; }
.search { display: flex; align-items: center; gap: 7px; height: 30px; box-sizing: border-box; padding: 0 10px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-field); background: var(--tc-surface-raised); }
.search .app-icon { font-size: 14px; }
mark { background: var(--tc-accent-highlight); color: var(--tc-text-strong); }
.edit { display: grid; gap: 10px; padding: 10px; }
.actions { display: flex; gap: 6px; }
.picked { background: var(--tc-accent-subtle); }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100px, 100%), 1fr)); gap: 8px; }
</style>
