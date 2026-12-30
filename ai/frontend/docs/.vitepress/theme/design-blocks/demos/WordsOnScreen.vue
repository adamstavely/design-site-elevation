<template>
  <AppPicture title="Permit helper" label="A permit helper’s screen. An answer labeled Made with AI says a food stall needs a fire check, in the city code, section 12. A reminder says to check section 12 before applying. Under it are Copy and Try again buttons, a field named Ask about a permit with an example inside and a Send button, and a line saying not to include names or ID numbers.">
    <ChatBubble>
      <p><AiLabel /> <DocPin n="1" /></p>
      <p class="answer">A food stall needs a fire check. It’s in the city code, section 12. <DocPin n="2" /></p>
    </ChatBubble>
    <IconLine icon="info" class="quiet">Rules change. Check section 12 before you apply.<template #end><DocPin n="3" /></template></IconLine>
    <div class="actions"><UiButton size="sm">Copy</UiButton><UiButton size="sm">Try again</UiButton><DocPin n="4" /></div>
    <div>
      <p class="name">Ask about a permit <DocPin n="5" /></p>
      <div class="field"><span>For example: do I need one for a tent?</span><UiButton size="sm" variant="primary">Send</UiButton></div>
      <p class="quiet">Don’t include names or ID numbers. <DocPin n="6" /></p>
    </div>
  </AppPicture>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import AiLabel from './AiLabel.vue';
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';
import ChatBubble from './ChatBubble.vue';
import IconLine from './IconLine.vue';
</script>

<style scoped>
.answer { margin-top: 6px; }
.quiet { font-size: 13px; color: var(--tc-text-secondary); }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.name { font-weight: 500; color: var(--tc-text-strong); }
.field { display: flex; align-items: center; gap: 10px; margin: 6px 0; padding: 6px 6px 6px 12px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-field); font-size: 13px; color: var(--tc-text-secondary); }
.field > span { flex: 1; }
</style>
