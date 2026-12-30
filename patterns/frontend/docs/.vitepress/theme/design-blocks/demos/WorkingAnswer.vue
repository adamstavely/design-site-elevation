<template>
  <DocDemo label="A chat while the AI works. The question: Which permit do I need for a street party? Under it, three steps. Read the street rules is done. Checking May 4 is free is happening now. Write your answer is still to do. Usually about a minute. The box to type in is open, with a Stop button.">
    <PictureFrame class="chat">
      <ChatBubble me>Which permit do I need for a street party?</ChatBubble>
      <ChatBubble><div class="steps"><IconLine icon="circle-check" tone="success">Read the street rules<template #end><DocPin n="1" /></template></IconLine><IconLine icon="loader-circle" tone="strong">Checking May 4 is free<template #end><DocPin n="2" /></template></IconLine><IconLine icon="circle">Write your answer</IconLine><p>Usually about a minute <DocPin n="3" /></p></div></ChatBubble>
      <ChatField text="Add something else" stop><DocPin n="4" /></ChatField>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import ChatBubble from './ChatBubble.vue';
import ChatField from './ChatField.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import IconLine from './IconLine.vue';
import PictureFrame from './PictureFrame.vue';
</script>

<style scoped>
.chat { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 20px; }
.steps { display: grid; gap: 8px; }
.steps p:last-child { font-size: 13px; color: var(--tc-text-secondary); }
</style>
