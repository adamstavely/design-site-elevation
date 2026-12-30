<template>
  <DocDemo :label="double ? 'A form with four fields, in two columns.' : 'A form with three fields, one under another.'">
    <div class="form" :class="{ double }"><p v-for="n in double ? 4 : 3" :key="n"><i></i><span></span></p></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** Fields one under another, or `double`, side by side */
defineProps({ double: { type: Boolean, default: false } });
</script>

<style scoped>
.form { display: grid; gap: 12px; width: 170px; }
.double { grid-template-columns: 1fr 1fr; gap: 16px; width: 210px; }
i { display: block; width: 45%; height: 6px; border-radius: 3px; background: var(--tc-border-strong); }
span { display: block; height: 22px; margin-top: 5px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-md); background: var(--tc-surface-raised); }
</style>
