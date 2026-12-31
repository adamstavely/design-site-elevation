<template>
  <DocDemo label="A question: How easy or hard was that? Five boxes go from 1, Very hard, to 5, Very easy, and 4 is picked. Under it is an empty text field: What made it that way? (optional)">
    <div class="ask md-example">
      <strong>How easy or hard was that?</strong>
      <p class="scale"><span v-for="n in 5" :key="n" :class="{ on: n === 4 }">{{ n }}</span></p>
      <p class="ends"><span>Very hard</span><span>Very easy</span></p>
      <FieldBox label="What made it that way? (optional)" />
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import FieldBox from './FieldBox.vue';
</script>

<style scoped>
.ask { width: 360px; max-width: 100%; box-sizing: border-box; margin: 0 auto; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.scale { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; margin: 10px 0 4px; }
.scale span { display: grid; place-items: center; height: 36px; box-sizing: border-box; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-md); font-weight: 600; color: var(--tc-text-strong); }
.scale .on { border: 2px solid var(--tc-accent); background: var(--tc-accent-subtle); color: var(--tc-accent-text); }
.ends { display: flex; justify-content: space-between; margin-bottom: 12px; color: var(--tc-text-secondary); }
</style>
