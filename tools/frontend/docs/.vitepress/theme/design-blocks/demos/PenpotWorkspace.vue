<template>
  <DocDemo label="Penpot’s workspace. On the left, pages above layers, with tabs for assets and tokens. In the middle, a toolbar above the canvas, which holds a board named Trips with two cards. On the right, buttons for comments, sharing and playing above the design panel, with size, layout and fill." plain>
    <div class="workspace">
      <div class="left">
        <p class="name">Travel app</p>
        <p class="tabs"><span class="on">Layers</span><span>Assets</span><span>Tokens</span></p>
        <p class="group">Pages <DocPin n="1" /></p>
        <p class="page">Home</p>
        <p class="group">Layers <DocPin n="2" /></p>
        <p v-for="[icon, name, depth] in LAYERS" :key="name" class="layer" :class="depth"><AppIcon :name="icon" />{{ name }}</p>
      </div>
      <div class="canvas">
        <div class="top"><p class="tools"><span v-for="(tool, i) in TOOLS" :key="tool" :class="{ on: !i }"><AppIcon :name="tool" /></span></p><DocPin n="3" /></div>
        <div class="board"><p>Trips</p><div class="cards"><PenpotCard size="medium" /><PenpotCard size="medium" /></div></div>
        <DocPin n="4" class="corner" />
      </div>
      <div class="right">
        <p class="actions"><DocPin n="6" /><AppIcon name="message-circle" class="first" /><AppIcon name="share-2" /><AppIcon name="play" /></p>
        <p class="tabs"><span class="on">Design</span><span>Prototype</span><span>Inspect</span></p>
        <p class="group">Size</p>
        <p class="pair"><span class="value">W 390</span><span class="value">H 844</span></p>
        <p class="group">Layout</p>
        <p class="value">Flex, gap 10</p>
        <p class="group">Fill</p>
        <p class="fill"><i></i>FFFFFF</p>
        <DocPin n="5" class="end" />
      </div>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import PenpotCard from './PenpotCard.vue';

const TOOLS = ['mouse-pointer-2', 'frame', 'square', 'type', 'image', 'pen-tool'];
const LAYERS = [['frame', 'Trips', ''], ['component', 'Trip card', 'in'], ['type', 'City', 'deep'], ['image', 'Picture', 'deep']];
</script>

<style scoped>
.workspace { display: grid; grid-template-columns: 158px minmax(0, 1fr) 168px; min-height: 320px; overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 12px; line-height: 16px; color: var(--tc-text-primary); }
.left, .right { padding: 12px 10px; }
.left { border-right: 1px solid var(--app-border); }
.right { display: flex; flex-direction: column; border-left: 1px solid var(--app-border); }
.name { margin-bottom: 10px; font-size: 13px; font-weight: 600; color: var(--tc-text-strong); }
.tabs { display: flex; gap: 2px; padding: 3px; border-radius: var(--app-radius-md); background: var(--tc-fill-default); font-size: 11px; font-weight: 500; color: var(--tc-text-secondary); }
.tabs span { flex: 1 1 auto; padding: 2px; border-radius: 4px; text-align: center; }
.on { background: var(--tc-surface-raised); color: var(--tc-accent-text); }
.group { display: flex; align-items: center; justify-content: space-between; min-height: 22px; margin-top: 8px; font-size: 11px; color: var(--tc-text-secondary); }
.page { padding: 4px 6px; border-radius: 4px; background: var(--tc-accent-subtle); }
.layer { display: flex; align-items: center; gap: 6px; padding: 3px 0; }
.app-icon { font-size: 12px; }
.tools .app-icon { font-size: 15px; }
.actions .app-icon { font-size: 14px; }
.in { padding-left: 8px; }
.deep { padding-left: 18px; }
.canvas { position: relative; display: grid; grid-template-rows: auto 1fr; justify-items: center; align-items: center; padding: 12px; background: var(--tc-fill-default); }
.top { display: flex; align-items: center; gap: 8px; }
.tools { display: flex; gap: 2px; padding: 4px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-md); }
.tools span { display: grid; place-items: center; width: 28px; height: 26px; border-radius: var(--app-radius-md); }
.tools .on { background: var(--tc-accent-subtle); }
.board > p { margin-bottom: 4px; font-size: 11px; color: var(--tc-accent-text); }
.cards { display: flex; gap: 10px; padding: 14px; border: 2px solid var(--tc-accent); background: var(--tc-surface-raised); }
.corner { position: absolute; left: 14px; bottom: 14px; }
.actions { display: flex; align-items: center; gap: 9px; margin-bottom: 8px; }
.first { margin-left: auto; }
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.value { padding: 3px 7px; border: 1px solid var(--app-border); border-radius: 4px; background: var(--tc-surface-sunken); }
.fill { display: flex; align-items: center; gap: 7px; }
.fill i { width: 16px; height: 16px; box-sizing: border-box; border: 1px solid var(--tc-border-strong); border-radius: 4px; background: var(--tc-surface-raised); }
.end { margin: auto 0 0 auto; }
@media (max-width: 700px) { .workspace { grid-template-columns: minmax(0, 1fr); } .left { border-right: 0; border-bottom: 1px solid var(--app-border); } .right { border-left: 0; border-top: 1px solid var(--app-border); } .canvas { gap: 16px; padding-bottom: 48px; } }
@media (max-width: 400px) { .tools span { width: 22px; } .cards { padding: 8px; gap: 6px; } .cards > * { width: 82px; } }
</style>
