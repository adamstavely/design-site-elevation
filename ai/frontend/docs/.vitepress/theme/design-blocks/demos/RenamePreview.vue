<template>
  <AppPicture title="Rename 24 files" icon="file-pen" label="A preview of renaming 24 files. A green line says nothing has changed yet. Three files are shown with their old and new names. Two are ticked and one isn’t. The buttons are Cancel and Rename 23 files. Below, a message says 23 files renamed, with Undo.">
    <p class="safe"><AppIcon name="shield-check" />Nothing has changed yet <DocPin n="1" /></p>
    <div>
      <p class="head"><strong>How they’ll look <DocPin n="2" /></strong><span>3 of 24</span></p>
      <div v-for="[from, to, on] in files" :key="from" class="file">
        <UiCheckbox :model-value="on" :aria-label="from" /><s>{{ from }}</s><span class="to">{{ to }}</span><DocPin v-if="!on" n="3" />
      </div>
    </div>
    <div class="actions"><UiButton size="sm">Cancel</UiButton><UiButton size="sm" variant="primary">Rename 23 files</UiButton><DocPin n="4" /></div>
    <template #after><p class="toast"><AppIcon name="circle-check" /><span>23 files renamed</span><DocPin n="5" class="pin" /><span class="undo">Undo</span></p></template>
  </AppPicture>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import UiCheckbox from '../../../../../src/components/ui/UiCheckbox.vue';
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';

const files = [['scan_001.pdf', 'Permit, Harbor St.pdf', true], ['scan_002.pdf', 'Permit, Mill Rd.pdf', true], ['notes final.docx', 'Notes, May 4.docx', false]];
</script>

<style scoped>
.safe { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: var(--app-radius-lg); background: var(--tc-status-success-bg); font-weight: 500; color: var(--tc-status-success-fg); }
.safe .app-icon { font-size: 17px; }
.head { display: flex; justify-content: space-between; margin-bottom: 8px; }
.head > span { font-size: 13px; color: var(--tc-text-secondary); }
.file { display: grid; grid-template-columns: 24px minmax(0, 1fr) minmax(0, 1fr) 22px; align-items: center; gap: 10px; min-height: 40px; border-top: 1px solid var(--app-border); overflow-wrap: anywhere; }
s { color: var(--tc-text-secondary); }
.to { font-weight: 500; color: var(--tc-text-strong); }
.actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 8px; }
.toast { display: flex; align-items: center; gap: 12px; max-width: 600px; margin: 14px auto 0; padding: 11px 16px; border-radius: var(--app-radius-lg); background: var(--app-action); color: var(--app-text-on-action); }
.toast .app-icon { font-size: 17px; }
.toast > span:first-of-type { flex: 1; }
.undo { font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
.toast .pin { background: var(--app-text-on-action); color: var(--app-action); }
@media (max-width: 640px) { .file { grid-template-columns: 24px minmax(0, 1fr) 22px; gap: 0 10px; padding: 8px 0; } .to { grid-column: 2; } .file .md-pin { grid-area: 1 / 3 / 3; } }
</style>
