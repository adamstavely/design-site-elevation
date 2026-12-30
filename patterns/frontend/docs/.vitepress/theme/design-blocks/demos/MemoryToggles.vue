<template>
  <DocDemo label="Two settings. Remember my address: on. Remember past chats: off. Then a link: Forget everything.">
    <div class="settings md-example"><p><span>Remember my address</span><span class="md-badge md-badge--success">On</span></p><p><span>Remember past chats</span><span class="md-badge md-badge--neutral">Off</span></p><p><PictureLink>Forget everything</PictureLink></p></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import PictureLink from './PictureLink.vue';
</script>

<style scoped>
.settings { display: grid; gap: 10px; width: 260px; max-width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; }
p { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
p + p { padding-top: 10px; border-top: 1px solid var(--app-border); }
</style>
