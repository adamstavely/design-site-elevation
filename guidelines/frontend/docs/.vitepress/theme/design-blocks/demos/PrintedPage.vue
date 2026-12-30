<template>
  <DocDemo label="A printed page. At the top: Example City Permits, and Printed April 3, 2027. The title is Deck permit 20418, for 12 Example St, Denver, approved. A table has the columns Inspection, When and Result, and three inspections that passed. Under it: Rules for decks: example.gov/decks. At the bottom: Permit 20418, and Page 1 of 2.">
    <div class="sheet"><PaperSheet>
      <div class="page">
        <p class="edge"><span>Example City Permits <DocPin n="1" /></span><span>Printed April 3, 2027</span></p>
        <strong class="title">Deck permit 20418</strong>
        <p>12 Example St, Denver. Approved.</p>
        <div class="rows">
          <p class="names"><span>Inspection <DocPin n="2" /></span><span>When</span><span>Result</span></p>
          <p v-for="[name, when] in rows" :key="name"><span>{{ name }}</span><span>{{ when }}</span><span>Passed</span></p>
        </div>
        <p>Rules for decks: example.gov/decks <DocPin n="3" /></p>
        <p class="edge foot"><span>Permit 20418</span><span>Page 1 of 2 <DocPin n="4" /></span></p>
      </div>
    </PaperSheet></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import PaperSheet from './PaperSheet.vue';

const rows = [['Footings', 'March 12'], ['Framing', 'March 26'], ['Final', 'April 2']];
</script>

<style scoped>
.sheet { max-width: 430px; margin: 0 auto; }
.page { padding: 28px 30px; font-size: 13px; }
.edge { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; font-size: 12px; color: var(--tc-text-secondary); }
.title { display: block; margin: 16px 0 4px; font-size: 20px; line-height: 28px; font-weight: 600; }
.rows { margin: 14px 0; }
.rows p { display: grid; grid-template-columns: 1.5fr 1fr 0.8fr; gap: 8px; padding: 7px 0; border-bottom: 1px solid var(--tc-border-strong); }
.rows .names { border-color: var(--tc-text-strong); font-weight: 600; }
.rows span:last-child { text-align: right; }
.foot { margin-top: 40px; padding-top: 8px; border-top: 1px solid var(--tc-border-strong); }
</style>
