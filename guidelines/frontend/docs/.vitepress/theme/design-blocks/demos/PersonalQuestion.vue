<template>
  <DocDemo label="A form called Prove who you are. Under the title is the Privacy Act Statement: what law lets us ask, what it’s for, who sees it, and what happens if you say no. Then a Social Security number field, with the help text We use it to match your tax record. Only the last four digits, 4321, are showing, with a Show button. Below it is a link: I don’t have one, or don’t want to give it. The button says Continue.">
    <PictureFrame size="small">
      <div class="form">
        <strong class="title">Prove who you are</strong>
        <div class="notice"><strong>Privacy Act Statement</strong> <DocPin n="1" /><p>What law lets us ask, what it’s for, who sees it, and what happens if you say no.</p></div>
        <FieldBox label="Social Security number" value="•••-••-4321" help="We use it to match your tax record."><DocPin n="2" /><template #help><DocPin n="3" /></template><template #end><span class="show">Show</span></template></FieldBox>
        <p class="other"><AppIcon name="circle-help" /><span class="link">I don’t have one, or don’t want to give it</span><DocPin n="4" /></p>
        <div><UiButton size="sm" variant="primary">Continue</UiButton></div>
      </div>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import FieldBox from './FieldBox.vue';
import PictureFrame from './PictureFrame.vue';
</script>

<style scoped>
.form { display: grid; gap: 14px; padding: 22px; font-size: 13px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.title { font-size: 16px; }
.notice { padding: 12px 14px; border-radius: var(--app-radius-lg); background: var(--tc-surface-sunken); color: var(--tc-text-secondary); }
.show { margin-left: auto; font-weight: 600; color: var(--app-link); }
.other { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.other .app-icon { font-size: 16px; color: var(--tc-text-secondary); }
.link { font-weight: 600; color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
</style>
