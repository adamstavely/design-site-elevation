<template>
  <PageSection title="Make it work for everyone" divided>
    <EveryoneRows :items="items" />
  </PageSection>
</template>

<script setup>
import EveryoneRows from './EveryoneRows.vue';
import PageSection from './PageSection.vue';

/**
 * The accessibility section every page of guidance has: always this title, always near the end.
 * Three to five things to do, each { icon, title, body, cite }. It's the app's match for `::: everyone` on the guidelines site.
 */
defineProps({
  items: { type: Array, required: true },
});
</script>
