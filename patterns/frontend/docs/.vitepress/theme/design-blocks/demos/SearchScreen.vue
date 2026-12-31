<template>
  <DocDemo label="A page of permits. At the top is a search box with deck typed in it, and a Search button. On the left are filters with counts. Status: Open, 3, which is ticked; Closed, 12; On hold, 1. Year: 2026, 3, which is ticked; 2025, 9. The results say 3 permits for deck, newest first. Under that, Open and 2026 can each be taken off, or cleared together. Then come the three permits.">
    <div class="screen">
      <div class="top"><SearchField text="deck" clear /><UiButton size="sm" variant="primary">Search</UiButton><DocPin n="1" /></div>
      <div class="split">
        <div class="filters">
          <p class="name">Status <DocPin n="2" /></p><CheckLine on count="3">Open</CheckLine><CheckLine count="12">Closed</CheckLine><CheckLine count="1">On hold</CheckLine>
          <p class="name">Year</p><CheckLine on count="3">2026</CheckLine><CheckLine count="9">2025</CheckLine>
        </div>
        <div class="results">
          <p class="head"><span><strong>3 permits</strong> for “deck” <DocPin n="3" /></span><span class="quiet">Newest first <DocPin n="5" /></span></p>
          <p class="on"><FilterTag>Open</FilterTag><FilterTag>2026</FilterTag><span class="link">Clear all</span><DocPin n="4" /></p>
          <PermitResults />
        </div>
      </div>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import CheckLine from './CheckLine.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import FilterTag from './FilterTag.vue';
import PermitResults from './PermitResults.vue';
import SearchField from './SearchField.vue';
</script>

<style scoped>
.screen { overflow: hidden; max-width: 680px; margin: 0 auto; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 13px; text-align: left; }
.top { display: flex; align-items: center; gap: 12px; padding: 14px; border-bottom: 1px solid var(--app-border); }
.top > :first-child { flex: 1; min-width: 0; }
@media (max-width: 640px) { .top { gap: 8px; } }
.split { display: flex; }
.filters { display: grid; align-content: start; gap: 8px; flex: 0 0 152px; padding: 14px; border-right: 1px solid var(--app-border); }
.name { display: flex; justify-content: space-between; font-weight: 600; color: var(--tc-text-strong); }
.filters .name:not(:first-child) { margin-top: 6px; }
.results { flex: 1; min-width: 0; padding: 14px; }
.head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.quiet { color: var(--tc-text-secondary); }
.results .on { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 10px 0 4px; }
.link { font-weight: 600; color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
@media (max-width: 640px) { .split { flex-direction: column; } .filters { flex-basis: auto; border-right: 0; border-bottom: 1px solid var(--app-border); } }
</style>
