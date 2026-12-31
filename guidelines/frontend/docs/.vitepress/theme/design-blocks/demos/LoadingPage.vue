<template>
  <DocDemo label="A page called Deck permits while its list loads. The title bar, with Permits and Search, is already there. A spinner has the words Loading permits beside it. Three rows of gray shapes are where the permits will be.">
    <PictureFrame size="large">
      <div class="bar"><strong>Permits <DocPin n="1" /></strong><span>Search</span></div>
      <div class="page">
        <div class="head"><strong class="title">Deck permits</strong><p><AppIcon name="loader-circle" />Loading permits <DocPin n="2" /></p></div>
        <div v-for="(size, i) in ['long', 'short', 'medium']" :key="size" class="row"><span class="lines"><i :class="size"></i><i class="under"></i></span><i class="tag"></i><span class="slot"><DocPin v-if="!i" n="3" /></span></div>
      </div>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import PictureFrame from './PictureFrame.vue';
</script>

<style scoped>
.bar { display: flex; justify-content: space-between; gap: 12px; padding: 10px 14px; border-bottom: 1px solid var(--app-border); font-size: 13px; color: var(--tc-text-secondary); }
.page { padding: 18px; font-size: 13px; }
.head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding-bottom: 14px; }
.head p { display: flex; align-items: center; gap: 8px; color: var(--tc-text-secondary); }
.head .app-icon { font-size: 18px; color: var(--tc-accent-text); }
strong { font-weight: 600; color: var(--tc-text-strong); }
.title { font-size: 16px; }
.row { display: flex; align-items: center; gap: 12px; padding: 14px 0; border-top: 1px solid var(--app-border); }
.lines { display: grid; flex: 1; gap: 7px; }
i { display: block; height: 11px; border-radius: 5px; background: var(--tc-border-strong); }
.long { width: 70%; }
.medium { width: 62%; }
.short { width: 55%; }
.under { width: 38%; height: 8px; }
.tag { width: 44px; height: 18px; }
.slot { width: 22px; }
</style>
