<template>
  <UiGridPanel>
    <figure>
      <div inert><DashboardAnatomy plain /></div>
      <figcaption class="sr-only">A dashboard called Permits this month, with one menu set to All offices. 48 permits are waiting, 6 fewer than May. They take 9 days to decide, 2 more than May. A bar chart called Harbor office is slowest shows Harbor at 12 days, Elm at 8 and Main at 6. Under it are a link to see all 48 permits and the time it was updated.</figcaption>
    </figure>
  </UiGridPanel>
</template>

<script setup>
import UiGridPanel from '../../../../../src/components/ui/UiGridPanel.vue';
import DashboardAnatomy from './parts/DashboardAnatomy.vue';

/** The dashboard the Dashboard design process guide ends up with */
</script>
