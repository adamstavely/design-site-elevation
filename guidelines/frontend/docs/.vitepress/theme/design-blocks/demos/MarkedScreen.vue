<template>
  <DocDemo label="An app called Case files, with sample data. A purple banner that says CUI is at the top, and another at the bottom. Case 20418 has a CUI label. One paragraph starts with CUI in brackets: Alex Example lives at 12 Example St. The next starts with U: The office is open Monday to Friday. Then: Controlled by Example Agency, Records Office. The buttons are Export and Share.">
    <PictureFrame size="large">
      <p class="md-marking md-marking--cui banner">CUI <DocPin n="1" /></p>
      <div class="bar"><strong>Case files</strong><span>Sample data</span><AppIcon name="user" /></div>
      <div class="page">
        <div class="top"><strong class="title">Case 20418 <DocPin n="2" /></strong><span class="md-badge md-badge--neutral">CUI</span></div>
        <p><strong>(CUI)</strong> Alex Example lives at 12 Example St. <DocPin n="3" /></p>
        <p><strong>(U)</strong> The office is open Monday to Friday.</p>
        <div class="owner"><p>Controlled by <DocPin n="4" /></p><strong>Example Agency, Records Office</strong></div>
        <p class="actions"><UiButton size="sm" variant="primary">Export</UiButton><UiButton size="sm">Share</UiButton></p>
      </div>
      <p class="md-marking md-marking--cui">CUI</p>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import PictureFrame from './PictureFrame.vue';
</script>

<style scoped>
.banner :deep(.md-pin) { background: var(--app-text-on-action); color: var(--app-action); }
.bar, .top { display: flex; align-items: center; gap: 12px; }
.bar { padding: 9px 14px; border-bottom: 1px solid var(--app-border); font-size: 13px; color: var(--tc-text-secondary); }
.bar strong, .title { flex: 1; }
.bar .app-icon { font-size: 15px; }
.page { display: grid; gap: 12px; padding: 18px; font-size: 13px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.title { font-size: 16px; }
.owner { padding: 11px 14px; border-radius: var(--app-radius-lg); background: var(--tc-surface-sunken); }
.owner p { color: var(--tc-text-secondary); }
.actions { display: flex; gap: 8px; }
</style>
