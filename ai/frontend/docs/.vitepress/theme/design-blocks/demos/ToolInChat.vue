<template>
  <AppPicture title="Assistant" label="A chat where someone asks for a seat on the 8:05. A card from the Rail booking tool says it gets the train and date, and shows a seat map with seat 6A chosen and a button to hold it. Under the card, the assistant says seat 6A is held until 5:00 PM.">
    <ChatBubble me>Get me a seat on the 8:05</ChatBubble>
    <ScreenCard>
      <div class="who"><AppIcon name="train-front" /><strong>Rail booking</strong><DocPin n="1" /><span class="gets">Gets: train, date <DocPin n="2" /></span></div>
      <div class="seats"><i v-for="n in 16" :key="n" :class="{ chosen: n === 6, taken: [3, 4, 10, 13].includes(n) }"></i></div>
      <div class="pick"><DocPin n="3" /><span>Seat 6A, by the window</span><UiButton size="sm" variant="primary">Hold this seat</UiButton></div>
    </ScreenCard>
    <ChatBubble>Seat 6A is held until 5:00 PM. <DocPin n="4" /></ChatBubble>
  </AppPicture>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';
import ChatBubble from './ChatBubble.vue';
import ScreenCard from './ScreenCard.vue';
</script>

<style scoped>
.who { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 12px; font-size: 13px; }
.who .app-icon { font-size: 16px; }
.gets { margin-left: auto; color: var(--tc-text-secondary); }
.seats { display: grid; grid-template-columns: repeat(8, 1fr); gap: 6px; }
.seats i { height: 24px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-md); }
.seats .taken { background: var(--tc-fill-strong); }
.seats .chosen { border-color: var(--app-action); background: var(--app-action); }
.pick { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 12px; }
.pick > span:not(.md-pin) { flex: 1 1 150px; }
</style>
