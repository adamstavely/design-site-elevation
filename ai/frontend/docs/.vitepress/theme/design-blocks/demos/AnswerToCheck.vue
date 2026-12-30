<template>
  <AppPicture title="Report helper" label="A chat with a report helper. Someone asks what changed in park visits. The answer is labeled Made with AI, says what the reports don’t explain, and links to page 4 of the spring report. Under it are buttons to copy, edit or try again, and two feedback buttons.">
    <ChatBubble me>What changed in park visits this year?</ChatBubble>
    <ChatBubble>
      <p><AiLabel /> <DocPin n="1" /></p>
      <p class="answer">Visits rose in spring, mostly at the harbor sites. The reports don’t say why. <DocPin n="2" /></p>
      <IconLine icon="file-text"><span class="link">Spring report, page 4</span><template #end><DocPin n="3" /></template></IconLine>
    </ChatBubble>
    <div class="actions">
      <UiButton size="sm">Copy</UiButton><UiButton size="sm">Edit</UiButton><UiButton size="sm">Try again</UiButton><DocPin n="4" />
      <span class="end"><DocPin n="5" /><AppIcon name="thumbs-up" /><AppIcon name="thumbs-down" /></span>
    </div>
  </AppPicture>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import AiLabel from './AiLabel.vue';
import AppPicture from './AppPicture.vue';
import DocPin from './DocPin.vue';
import ChatBubble from './ChatBubble.vue';
import IconLine from './IconLine.vue';
</script>

<style scoped>
.answer { margin: 8px 0 10px; }
.link { color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.end { display: flex; align-items: center; gap: 10px; margin-left: auto; color: var(--tc-text-secondary); }
.end .app-icon { font-size: 17px; }
</style>
