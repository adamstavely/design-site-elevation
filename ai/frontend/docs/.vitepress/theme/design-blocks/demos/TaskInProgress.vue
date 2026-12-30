<template>
  <AppPicture title="Travel helper" label="A travel helper working on a task: plan a trip to Boston, May 4. Three steps are done, booking the train is waiting for an answer, and one step is still to do. A question asks whether to book the 8:05 for $64, with buttons to book it or change it. A Stop button is at the top.">
    <template #end><DocPin n="4" /><UiButton size="sm">Stop</UiButton></template>
    <p class="goal"><strong>Plan a trip to Boston, May 4</strong><DocPin n="1" /></p>
    <ScreenCard class="steps">
      <IconLine v-for="step in done" :key="step" icon="circle-check" tone="success">{{ step }}</IconLine>
      <IconLine icon="hand" tone="strong">Book the train: waiting for you<template #end><DocPin n="2" /></template></IconLine>
      <IconLine icon="circle">Add it to your calendar</IconLine>
    </ScreenCard>
    <ScreenCard tone="accent" class="ask">
      <div><p><strong>Book the 8:05 to Boston?</strong> <DocPin n="3" /></p><p class="details">$64 on your travel card. Free to cancel until May 3.</p></div>
      <UiButton size="sm" variant="primary">Book it</UiButton><UiButton size="sm">Change</UiButton>
    </ScreenCard>
  </AppPicture>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';
import IconLine from './IconLine.vue';
import ScreenCard from './ScreenCard.vue';

const done = ['Checked your calendar', 'Found three trains', 'Checked the travel rules'];
</script>

<style scoped>
.goal { display: flex; justify-content: space-between; gap: 12px; }
.steps { display: grid; gap: 8px; }
.ask { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.ask > div { flex: 1 1 240px; }
.details { font-size: 13px; color: var(--tc-text-secondary); }
</style>
