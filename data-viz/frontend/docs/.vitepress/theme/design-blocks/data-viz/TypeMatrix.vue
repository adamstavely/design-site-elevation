<template>
  <UiTable caption="The patterns each type uses" bordered compact>
    <thead>
      <tr><th scope="col">Pattern</th><th v-for="type in DASHBOARD_TYPES" :key="type.id" scope="col" class="text-center">{{ type.name }}</th></tr>
    </thead>
    <tbody>
      <tr v-for="[pattern, types] in TYPE_PATTERNS" :key="pattern">
        <th scope="row" class="min-w-40">{{ pattern }}</th>
        <td v-for="type in DASHBOARD_TYPES" :key="type.id" class="text-center">
          <template v-if="types.includes(type.id)"><AppIcon name="check" class="yes" /><span class="sr-only">Yes</span></template>
          <template v-else><span aria-hidden="true">–</span><span class="sr-only">No</span></template>
        </td>
      </tr>
    </tbody>
  </UiTable>
</template>

<script setup>
import { DASHBOARD_TYPES, TYPE_PATTERNS } from './data/dashboardTypes.js';
import AppIcon from '../../../../../src/components/ui/AppIcon.vue';
import UiTable from '../../../../../src/components/ui/UiTable.vue';

/** Which patterns each type of dashboard is made of */
</script>

<style scoped>
.yes {
  @apply inline-block align-middle text-base text-success;
}
</style>
