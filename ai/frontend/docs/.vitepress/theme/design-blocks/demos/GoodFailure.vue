<template>
  <AppPicture title="Permit helper" label="A chat with a permit helper that failed. The question, Do I need a permit for a tent at the street fair?, is still there. A message says: I couldn’t reach the permit rules. I tried twice. Your question is saved. Its buttons are Try again and Search the rules yourself. The permits desk’s hours are below, with a note that the question will be passed on.">
    <ChatBubble me><template #before><DocPin n="1" /></template>Do I need a permit for a tent at the street fair?</ChatBubble>
    <ScreenCard tone="warning" class="failed">
      <AppIcon name="triangle-alert" />
      <div>
        <p><strong>I couldn’t reach the permit rules</strong> <DocPin n="2" /></p>
        <p>I tried twice. Your question is saved. <DocPin n="3" /></p>
        <div class="actions"><UiButton size="sm" variant="primary">Try again</UiButton><UiButton size="sm">Search the rules yourself</UiButton><DocPin n="4" /></div>
      </div>
    </ScreenCard>
    <IconLine icon="phone" class="desk">Permits desk, weekdays 8:00 to 5:00. We’ll pass on your question.<template #end><DocPin n="5" /></template></IconLine>
  </AppPicture>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';
import ChatBubble from './ChatBubble.vue';
import IconLine from './IconLine.vue';
import ScreenCard from './ScreenCard.vue';
</script>

<style scoped>
.failed { display: flex; gap: 12px; }
.failed > .app-icon { flex-shrink: 0; margin-top: 1px; font-size: 19px; color: var(--tc-status-warning-fg); }
.failed p + p { margin-top: 3px; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 12px; }
.desk { font-size: 13px; }
</style>
