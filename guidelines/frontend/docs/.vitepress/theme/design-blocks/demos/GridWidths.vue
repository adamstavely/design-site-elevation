<template>
  <DocDemo label="The same page at three widths. At 1280 pixels, content and a side panel sit above four cards. At 768 pixels, there are two cards in a row. At 320 pixels, everything is in one column.">
    <div class="widths">
      <figure v-for="w in ['1280', '768', '320']" :key="w">
        <div class="page" :class="`w${w}`">
          <span class="box all">1</span><span class="box tall">2</span><span class="box side">3</span>
          <div class="cards all"><span v-for="n in w === '1280' ? 4 : 2" :key="n" class="box">4</span></div>
        </div>
        <figcaption>{{ w }}px</figcaption>
      </figure>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
</script>

<style scoped>
.widths { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: center; gap: 24px; }
figure { max-width: 100%; margin: 0; text-align: center; font-size: 12px; color: var(--tc-text-secondary); }
figcaption { margin-top: 8px; }
.page { display: grid; gap: 6px; padding: 8px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); }
.w1280 { width: 330px; max-width: 100%; grid-template-columns: minmax(0, 1fr) 80px; }
.w768 { width: 190px; grid-template-columns: minmax(0, 1fr) 60px; }
.w320 { width: 90px; }
.box { display: grid; place-items: center; min-height: 28px; border: 1.5px solid var(--tc-accent); border-radius: var(--app-radius-md); background: var(--tc-accent-subtle); font-weight: 600; color: var(--tc-accent-text); }
.tall { min-height: 70px; }
.all { grid-column: 1 / -1; }
.cards { display: grid; gap: 6px; }
.w1280 .cards { grid-template-columns: repeat(4, 1fr); }
.w768 .cards { grid-template-columns: repeat(2, 1fr); }
</style>
