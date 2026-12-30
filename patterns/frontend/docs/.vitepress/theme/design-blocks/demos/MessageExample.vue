<template>
  <DocDemo :label="described">
    <div class="message md-example">
      <ToastBox v-if="kind === 'toast'" :text="title" :action="action" :icon="icon" />
      <DialogBox v-else-if="kind === 'dialog'" :title="title" :text="text" :confirm="action" :cancel="cancel" :danger="danger" />
      <AlertBox v-else :tone="kind" :title="title" :text="text" :action="action" />
    </div>
  </DocDemo>
</template>

<script setup>
import { computed } from 'vue';
import AlertBox from './AlertBox.vue';
import DialogBox from './DialogBox.vue';
import DocDemo from './DocDemo.vue';
import ToastBox from './ToastBox.vue';

/** One message: a toast, a dialog, or an alert in one of its four colors (info, success, warning, danger) */
const props = defineProps({
  kind: { type: String, required: true },
  title: { type: String, required: true },
  text: { type: String, default: '' },
  action: { type: String, default: '' },
  cancel: { type: String, default: '' },
  danger: { type: Boolean, default: false },
  /** A toast's icon */
  icon: { type: String, default: 'circle-check' },
});
const names = { toast: 'A toast', dialog: 'A box in front of the page', info: 'An information alert', success: 'A success alert', warning: 'A warning', danger: 'An error' };
const described = computed(() => {
  const buttons = [props.cancel, props.action].filter(Boolean).join(', ');
  return `${names[props.kind]}: ${[props.title, props.text].filter(Boolean).map((t) => (/[.?!]$/.test(t) ? t : `${t}.`)).join(' ')}${buttons ? ` Buttons: ${buttons}.` : ''}`;
});
</script>

<style scoped>
.message { display: grid; justify-items: center; width: 100%; max-width: 320px; }
</style>
