<template>
  <DocDemo label="A tablet with a search box, with deck typed in it, and a button beside it: Filters, 2 on. Under them: 3 permits for deck, and the three permits.">
    <div class="tablet">
      <div class="top"><SearchField text="deck" clear /><UiButton icon="sliders-horizontal">Filters (2)</UiButton></div>
      <p><strong>3 permits</strong> for “deck”</p>
      <PermitResults />
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import PermitResults from './PermitResults.vue';
import SearchField from './SearchField.vue';
</script>

<style scoped>
.tablet { max-width: 520px; box-sizing: border-box; margin: 0 auto; padding: 14px; border: 8px solid var(--tc-text-strong); border-radius: 20px; background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
.top { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
.top > :first-child { flex: 1; height: 40px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
</style>
