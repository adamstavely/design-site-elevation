<template>
  <DashScreen title="Why permits take longer this summer" :pin="1">
    <p class="words"><span>Decisions took two days longer in June than in May. One office explains most of it.</span><UiNumber size="sm">2</UiNumber></p>
    <DashPart title="Days to decide, January to June" :pin="3">
      <DashLine :values="[6, 6, 7, 7, 7, 9]" :width="480" :height="110" area />
      <DashTip :pin="4">June: Harbor lost two reviewers</DashTip>
    </DashPart>
    <p class="words">Harbor is now the slowest office. The others kept their pace.</p>
    <DashPart title="Permits that waited longest" :pin="5"><DashList /></DashPart>
    <DashMore :pin="6" />
  </DashScreen>
</template>

<script setup>
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';
import DashLine from '../screens/DashLine.vue';
import DashList from '../screens/DashList.vue';
import DashMore from '../screens/DashMore.vue';
import DashPart from '../screens/DashPart.vue';
import DashScreen from '../screens/DashScreen.vue';
import DashTip from '../screens/DashTip.vue';

/** A magazine dashboard, with its parts numbered */
</script>

<style scoped>
.words {
  @apply flex items-start justify-between gap-2 text-base text-ink-secondary;
}
</style>
