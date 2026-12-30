<template>
  <UiTable caption="Which type to use" bordered>
    <thead>
      <tr><th scope="col">People need</th><th scope="col">Start with</th></tr>
    </thead>
    <tbody>
      <tr v-for="type in DASHBOARD_TYPES" :key="type.id">
        <th scope="row">{{ type.need }}</th>
        <td><UiLink :href="`#${type.id}`" arrow>{{ type.name }}</UiLink></td>
      </tr>
    </tbody>
  </UiTable>
</template>

<script setup>
import { DASHBOARD_TYPES } from './data/dashboardTypes.js';
import UiLink from '../../../../../src/components/ui/UiLink.vue';
import UiTable from '../../../../../src/components/ui/UiTable.vue';

/** What people need, and the type to start with. Each link opens that type's tab in DashboardTypeTabs. */
</script>
