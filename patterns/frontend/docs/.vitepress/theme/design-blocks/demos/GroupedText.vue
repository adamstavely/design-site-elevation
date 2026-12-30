<template>
  <DocDemo :label="boxed ? 'A heading and a line of text, inside three boxes, one within another.' : 'Two groups of text, each with a heading, with space between them.'">
    <div v-if="boxed" class="box"><div class="box"><div class="box group"><b></b><i></i></div></div></div>
    <div v-else class="groups"><div v-for="n in 2" :key="n" class="group"><b></b><i></i><i class="short"></i></div></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** Text grouped by space, or `boxed`, with a box in a box in a box */
defineProps({ boxed: { type: Boolean, default: false } });
</script>

<style scoped>
.groups { display: grid; gap: 18px; width: 210px; }
.group { display: grid; gap: 6px; }
.box { width: 210px; box-sizing: border-box; padding: 9px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); }
.box .box { width: auto; }
b { display: block; width: 50%; height: 9px; border-radius: 5px; background: var(--tc-accent-text); }
i { display: block; width: 90%; height: 6px; border-radius: 3px; background: var(--tc-border-strong); }
.short { width: 74%; }
</style>
