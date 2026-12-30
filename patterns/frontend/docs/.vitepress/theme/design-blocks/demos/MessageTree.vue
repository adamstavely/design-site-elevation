<template>
  <div class="tree">
    <DocDemo plain class="panel" label="A tree of questions that ends at a modal, a banner, a toast or a dialog. The same questions and answers are in the list below.">
      <div class="map">
        <svg class="lines" viewBox="0 0 710 420"><path v-for="d in lines" :key="d" :d="d" /></svg>
        <span v-for="[text, spot] in questions" :key="text" class="question" :class="spot">{{ text }}</span>
        <span v-for="[text, icon, spot] in results" :key="spot" class="result" :class="spot"><AppIcon :name="icon" />{{ text }}</span>
        <span v-for="spot in 10" :key="spot" class="answer" :class="`a${spot}`">{{ spot % 2 ? 'Yes' : 'No' }}</span>
      </div>
    </DocDemo>
  </div>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** Which kind of message to use, as a tree. It steps aside when there isn’t room: the list under it says the same */
const lines = [
  'M355 40V76H150V112', 'M355 40V76H500V112', 'M150 150V180H70V212', 'M150 150V180H230V212', 'M500 150V180H400V212',
  'M500 150V180H590V212', 'M590 250V280H480V306', 'M590 250V280H650V312', 'M480 344V366H400V384', 'M480 344V366H560V384',
];
const questions = [['Do they need to do something?', 'q1'], ['Before anything else?', 'q2'], ['Is it about something they did?', 'q3'], ['Is it a problem or warning?', 'q4'], ['Is it safe to close?', 'q5']];
const results = [['Modal', 'maximize', 'r1'], ['Banner', 'megaphone', 'r2'], ['Toast', 'bell', 'r3'], ['Dialog', 'message-circle', 'r4'], ['Toast', 'bell', 'r5'], ['Banner', 'megaphone', 'r6']];
</script>

<style scoped>
.tree { container-type: inline-size; margin-bottom: 16px; }
.panel { padding: 24px 0; border: 1px solid var(--app-accent-border); border-radius: var(--app-radius-xl); background-color: var(--tc-accent-subtle); background-image: var(--md-grid); background-size: 24px 24px; }
.map { position: relative; width: 710px; height: 420px; margin: 0 auto; font-size: 13px; line-height: 1.35; font-weight: 600; }
.lines { position: absolute; inset: 0; width: 710px; height: 420px; }
path { fill: none; stroke: var(--tc-accent); stroke-width: 2; }
.map > span { position: absolute; box-sizing: border-box; text-align: center; }
.question { padding: 9px 12px; border: 1px solid var(--tc-accent); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); color: var(--tc-text-strong); }
.result .app-icon { font-size: 15px; }
.result { display: flex; align-items: center; justify-content: center; gap: 7px; width: 112px; height: 34px; border-radius: var(--tc-radius-full); background: var(--app-action); color: var(--app-text-on-action); }
.answer { transform: translate(-50%, -50%); padding: 1px 9px; border: 1px solid var(--app-accent-border); border-radius: var(--tc-radius-full); background: var(--tc-surface-raised); font-size: 12px; color: var(--tc-accent-text); }
.q1 { left: 235px; top: 4px; width: 240px; }
.q2 { left: 50px; top: 112px; width: 200px; }
.q3 { left: 385px; top: 112px; width: 230px; }
.q4 { left: 490px; top: 212px; width: 200px; }
.q5 { left: 385px; top: 306px; width: 190px; }
.r1 { left: 14px; top: 212px; }
.r2 { left: 174px; top: 212px; }
.r3 { left: 344px; top: 212px; }
.r4 { left: 594px; top: 312px; }
.r5 { left: 344px; top: 384px; }
.r6 { left: 504px; top: 384px; }
.a1 { left: 250px; top: 76px; }
.a2 { left: 430px; top: 76px; }
.a3 { left: 110px; top: 180px; }
.a4 { left: 190px; top: 180px; }
.a5 { left: 450px; top: 180px; }
.a6 { left: 545px; top: 180px; }
.a7 { left: 535px; top: 280px; }
.a8 { left: 622px; top: 280px; }
.a9 { left: 440px; top: 366px; }
.a10 { left: 520px; top: 366px; }
@container (max-width: 711px) { .panel { display: none; } }
</style>
