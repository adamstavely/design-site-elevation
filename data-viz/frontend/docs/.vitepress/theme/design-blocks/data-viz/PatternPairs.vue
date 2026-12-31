<template>
  <LinkRows v-slot="{ row }" :rows="ROWS">
    <div class="picture" aria-hidden="true">
      <DashNumber v-if="row.picture === 'number'" label="Waiting" value="48" change="6 fewer than May"><DashLine small :width="170" :height="26" class="mt-1" /></DashNumber>
      <ul v-else-if="row.picture === 'table'" class="box">
        <li v-for="office in OFFICES" :key="office.name" class="office"><span class="w-12">{{ office.name }}</span><DashLine small :values="office.values" :width="90" :height="20" class="max-w-20" /><span class="ml-auto">{{ office.values.at(-1) }}</span></li>
      </ul>
      <div v-else class="box"><p class="flex items-center gap-1 text-xs font-semibold text-ink-strong">Days to decide<AppIcon name="info" class="text-sm" /></p><DashTip>Online applications only</DashTip></div>
    </div>
  </LinkRows>
</template>

<script setup>
import AppIcon from '../../../../../src/components/ui/AppIcon.vue';
import LinkRows from './parts/LinkRows.vue';
import DashLine from './screens/DashLine.vue';
import DashNumber from './screens/DashNumber.vue';
import DashTip from './screens/DashTip.vue';

/** Dashboard patterns that suit each other, each with a small picture of the two together */
const ROWS = [
  { title: 'A number, a trend arrow and a tiny chart', body: 'The value, which way it’s going, and its shape[^process]', picture: 'number' },
  { title: 'A table layout and the same small chart in each row', body: 'People compare like with like', picture: 'table' },
  { title: 'Little space, and details on demand', body: 'Where the data comes from can go in a tooltip or on its own page[^process]', picture: 'tooltip' },
];
const OFFICES = [
  { name: 'Harbor', values: [8, 8, 9, 9, 10, 12] },
  { name: 'Elm', values: [7, 7, 7, 8, 8, 8] },
  { name: 'Main', values: [7, 6, 6, 6, 6, 6] },
];
</script>

<style scoped>
.picture {
  @apply w-52 shrink-0;
}
.box {
  @apply rounded-tile border border-line bg-surface-raised px-3 py-2 text-ink;
}
.office {
  @apply flex items-center gap-3 border-t border-line py-1.5 text-xs first:border-t-0;
}
</style>
