<template>
  <DocDemo label="A video player with a play button, captions, a button for audio description, and a transcript link below it.">
    <div class="wrap">
      <div class="player">
        <div class="picture">
          <span class="play"><AppIcon name="play" /></span><DocPin n="1" class="first" />
          <p class="caption">[door closes] First, sign in at the desk.</p><DocPin n="2" class="second" />
        </div>
        <div class="controls"><AppIcon name="play" /><span class="track"><i></i></span><span>0:36 / 2:04</span><AppIcon name="captions" /><AppIcon name="audio-lines" /><DocPin n="3" /><AppIcon name="settings" /><AppIcon name="maximize" /></div>
      </div>
      <p class="transcript"><AppIcon name="file-text" /><span>Read the transcript</span><DocPin n="4" /></p>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.wrap { max-width: 520px; margin: 0 auto; }
.player { overflow: hidden; border-radius: var(--app-radius-xl); background: var(--app-code-bg); color: var(--app-code-text); }
.picture { position: relative; display: grid; place-items: center; height: 220px; background: linear-gradient(135deg, light-dark(var(--app-seq-blue-7), var(--app-seq-blue-1)), light-dark(var(--app-seq-blue-5), var(--app-seq-blue-3))); }
.play { display: grid; place-items: center; width: 60px; height: 60px; border-radius: 50%; background: var(--app-code-text); color: var(--app-code-bg); font-size: 26px; }
.md-pin { box-shadow: 0 0 0 2px var(--app-code-text); }
.first, .second { position: absolute; }
.first { left: calc(50% + 38px); top: 70px; }
.second { right: 14px; bottom: 16px; }
.caption { position: absolute; bottom: 14px; left: 14px; right: 44px; width: fit-content; margin: 0 auto; padding: 4px 12px; border-radius: 4px; background: var(--app-code-bg); color: var(--app-code-text); }
.controls { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; padding: 12px 16px; font-size: 12px; }
.controls .app-icon { font-size: 17px; }
.track { flex: 1; min-width: 60px; height: 4px; border-radius: 9px; background: var(--app-code-muted); }
.track i { display: block; width: 30%; height: 4px; border-radius: 9px; background: var(--app-code-text); }
.play .app-icon { font-size: 26px; }
.transcript .app-icon { font-size: 16px; }
.transcript { display: flex; align-items: center; gap: 10px; margin-top: 12px; padding: 10px 14px; border: 1px solid var(--app-border); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); }
.transcript span:not(.md-pin) { flex: 1; color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
.transcript .md-pin { box-shadow: none; }
</style>
