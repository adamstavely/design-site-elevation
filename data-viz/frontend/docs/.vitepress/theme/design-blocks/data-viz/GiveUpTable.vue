<template>
  <UiTable caption="What to do more of when you want less of something" bordered>
    <thead>
      <tr><th scope="col">If you want less</th><th v-for="[key, title] in COLUMNS" :key="key" scope="col">{{ title }}</th></tr>
    </thead>
    <tbody>
      <tr v-for="row in GIVE_UP" :key="row.less">
        <th scope="row"><span class="flex items-center gap-2"><AppIcon :name="row.icon" class="text-base text-accent-text" />{{ row.less }}</span></th>
        <td v-for="[key] in COLUMNS" :key="key" class="cell"><template v-if="row[key]">{{ row[key] }}</template><template v-else><span aria-hidden="true">–</span><span class="sr-only">Doesn’t apply</span></template></td>
      </tr>
    </tbody>
  </UiTable>
</template>

<script setup>
import { GIVE_UP } from './data/dashboardTradeoffs.js';
import AppIcon from '../../../../../src/components/ui/AppIcon.vue';
import UiTable from '../../../../../src/components/ui/UiTable.vue';

/** For less of one thing, what to do with each of the others */
const COLUMNS = [
  ['pages', 'More pages'],
  ['summarizing', 'More summarizing'],
  ['interaction', 'More interaction'],
  ['space', 'More space'],
];
</script>

<style scoped>
.cell {
  @apply min-w-28 align-top;
}
</style>
