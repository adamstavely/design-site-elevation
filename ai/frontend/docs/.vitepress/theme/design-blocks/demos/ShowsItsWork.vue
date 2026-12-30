<template>
  <AppPicture title="Travel helper" label="An answer from a travel helper. It says it finished in 7 seconds, and that the 8:05 gets there by 11:40 and fits the travel rules, with How I got this to open. Under it: Was this helpful? with Helpful and Not helpful buttons. Then What was wrong? with four short choices, and a line saying the travel team gets the chat with the report, with a link to leave the chat out.">
    <ChatBubble>
      <IconLine icon="circle-check" tone="success">Finished in 7 seconds<template #end><DocPin n="1" /></template></IconLine>
      <p class="answer">The 8:05 gets you there by 11:40, and it fits the travel rules. <DocPin n="2" /></p>
      <IconLine icon="chevron-down"><span class="link">How I got this</span><template #end><DocPin n="3" /></template></IconLine>
    </ChatBubble>
    <div class="actions"><span class="quiet">Was this helpful?</span><UiButton size="sm">Helpful</UiButton><UiButton size="sm">Not helpful</UiButton><DocPin n="4" /></div>
    <ScreenCard>
      <p><strong>What was wrong?</strong> <DocPin n="5" /></p>
      <p class="choices"><span v-for="c in choices" :key="c" class="md-badge md-badge--neutral">{{ c }}</span></p>
      <p class="quiet">The travel team gets this chat with your report. <span class="link">Leave the chat out</span> <DocPin n="6" /></p>
    </ScreenCard>
  </AppPicture>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';
import ChatBubble from './ChatBubble.vue';
import IconLine from './IconLine.vue';
import ScreenCard from './ScreenCard.vue';

const choices = ['It’s not true', 'It’s out of date', 'It missed something', 'Something else'];
</script>

<style scoped>
.answer { margin: 8px 0; }
.link { color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.quiet { font-size: 13px; color: var(--tc-text-secondary); }
.choices { display: flex; flex-wrap: wrap; gap: 7px; margin: 9px 0; }
</style>
