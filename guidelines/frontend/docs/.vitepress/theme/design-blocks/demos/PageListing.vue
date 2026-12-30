<template>
  <DocDemo label="The same page in three places: a browser tab, a search result with its title and description, and a link shared in chat with its image.">
    <div class="places">
      <div class="browser"><span class="tab"><AppIcon name="file-text" />Plan a site visit · Field office <DocPin n="1" /></span><span class="new">New tab</span></div>
      <div class="card result">
        <p class="where">Search result</p>
        <p class="address">agency.example › visits</p>
        <p class="title">Plan a site visit · Field office <DocPin n="1" /></p>
        <p>Book a visit to a field office: who can host, what to bring, and how far ahead to ask. <DocPin n="2" /></p>
      </div>
      <div class="card shared">
        <div class="image"><DocPin n="3" /></div>
        <div class="text"><p class="where">Shared in chat</p><strong>Plan a site visit</strong><p class="where">agency.example</p></div>
      </div>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.places { display: grid; grid-template-columns: minmax(0, 1fr) 220px; gap: 18px; align-items: start; }
.browser { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; padding: 8px 12px 0; overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-sunken); font-size: 12px; }
.tab { display: flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 8px 8px 0 0; background: var(--tc-surface-raised); }
.tab .app-icon { font-size: 14px; }
.result .md-pin { margin-left: 6px; }
.new { padding: 0 12px; color: var(--tc-text-secondary); }
.card { overflow: hidden; border: 1px solid var(--app-border); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); }
.result { padding: 16px; font-size: 13px; color: var(--tc-text-secondary); }
.where, .address { font-size: 12px; color: var(--tc-text-secondary); }
.address { margin-top: 6px; }
.title { margin: 2px 0; font-size: 17px; line-height: 24px; font-weight: 500; color: var(--app-link); }
.image { display: grid; place-items: center; height: 84px; background: var(--tc-accent-highlight); }
.text { padding: 12px; }
@media (max-width: 640px) { .places { grid-template-columns: minmax(0, 1fr); } }
</style>
