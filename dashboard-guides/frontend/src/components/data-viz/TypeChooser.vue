<template>
  <UiTable caption="Which type to use" bordered>
    <thead>
      <tr><th scope="col">People need</th><th scope="col">Start with</th></tr>
    </thead>
    <tbody>
      <tr v-for="type in DASHBOARD_TYPES" :key="type.id">
        <th scope="row">{{ type.need }}</th>
        <td><UiLink :to="{ hash: `#${type.id}` }" arrow>{{ type.name }}</UiLink></td>
      </tr>
    </tbody>
  </UiTable>
</template>

<script setup>
import { DASHBOARD_TYPES } from '../../data/dashboardTypes.js';
import { UiLink, UiTable } from '../ui';

/** What people need, and the type to start with. Each link opens that type's tab in TypeAnatomy. */
</script>
