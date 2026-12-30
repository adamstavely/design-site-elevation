<template>
  <DocDemo label="A chat where the AI ran out of time. The question: What do I need for a street party? Half an answer, marked Not finished: You need a street closure permit. It costs $90. You’ll also need… Then a message: This took too long, so we stopped it. We’re busier than usual right now. Buttons: Carry on from here, Start again. The question is still in the box.">
    <PictureFrame size="large" class="chat">
      <ChatBubble me>What do I need for a street party?</ChatBubble>
      <ChatBubble><p class="mark"><span class="md-badge md-badge--warning">Not finished</span><DocPin n="1" /></p><p>You need a street closure permit. It costs $90. You’ll also need…</p></ChatBubble>
      <ScreenCard tone="warning"><p><strong>This took too long, so we stopped it</strong> <DocPin n="2" /></p><p class="why">We’re busier than usual right now.</p><p class="actions"><UiButton size="sm" variant="primary">Carry on from here</UiButton><UiButton size="sm">Start again</UiButton><DocPin n="3" /></p></ScreenCard>
      <ChatField text="What do I need for a street party?"><DocPin n="4" /></ChatField>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import ChatBubble from './ChatBubble.vue';
import ChatField from './ChatField.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import PictureFrame from './PictureFrame.vue';
import ScreenCard from './ScreenCard.vue';
</script>

<style scoped>
.chat { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 20px; }
.mark { display: flex; align-items: center; gap: 8px; }
.chat .mark { margin-bottom: 8px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.chat .why { margin: 3px 0 10px; color: var(--tc-text-secondary); }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
</style>
