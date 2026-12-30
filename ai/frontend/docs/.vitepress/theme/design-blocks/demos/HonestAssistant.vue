<template>
  <AppPicture title="Travel helper" label="A chat with Travel helper, labeled AI assistant. It says hello: I’m an AI assistant for work travel. I can find trains, check the rules and book for you. Someone asks: Are you a real person? It answers: No, I’m AI. Would you like to talk to someone at the travel desk? The travel desk’s hours are at the bottom.">
    <template #top><DocPin n="1" /><span class="md-badge md-badge--neutral">AI assistant</span><DocPin n="2" /></template>
    <ChatBubble>Hello. I’m an AI assistant for work travel. I can find trains, check the rules and book for you. <DocPin n="3" /></ChatBubble>
    <ChatBubble me>Are you a real person?</ChatBubble>
    <ChatBubble>No, I’m AI. Would you like to talk to someone at the travel desk? <DocPin n="4" /></ChatBubble>
    <IconLine icon="phone" class="desk">Travel desk, weekdays 8:00 to 5:00<template #end><DocPin n="5" /></template></IconLine>
  </AppPicture>
</template>

<script setup>
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';
import ChatBubble from './ChatBubble.vue';
import IconLine from './IconLine.vue';
</script>

<style scoped>
.desk { padding-top: 12px; border-top: 1px solid var(--app-border); font-size: 13px; }
</style>
