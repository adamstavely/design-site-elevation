<template>
  <DocDemo label="An email with the subject Your deck permit is approved, from Example City Permits, permits@example.gov. The heading says the same. Under it: You can start building on April 3. Keep a copy of the permit where an inspector can see it. A button says See your permit. Then: Or go to example.gov/permits and look for number 20418. At the bottom: You’re getting this because you applied on March 9, and a link, Change what we email you.">
    <PictureFrame>
      <div class="head"><strong>Your deck permit is approved <DocPin n="2" /></strong><p class="quiet">Example City Permits &lt;permits@example.gov&gt; <DocPin n="1" /></p></div>
      <div class="body">
        <strong class="title">Your deck permit is approved <DocPin n="3" /></strong>
        <p>You can start building on April 3. Keep a copy of the permit where an inspector can see it.</p>
        <p><UiButton size="sm" variant="primary">See your permit</UiButton> <DocPin n="4" /></p>
        <p class="quiet">Or go to example.gov/permits and look for number 20418. <DocPin n="5" /></p>
        <p class="quiet foot">You’re getting this because you applied on March 9. <span class="link">Change what we email you</span> <DocPin n="6" /></p>
      </div>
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
.head { padding: 14px 20px; border-bottom: 1px solid var(--app-border); background: var(--tc-surface-sunken); }
.body { display: grid; gap: 12px; padding: 22px 26px; }
strong { font-size: 15px; font-weight: 600; color: var(--tc-text-strong); }
.title { font-size: 20px; line-height: 28px; letter-spacing: -0.01em; }
.quiet { font-size: 13px; color: var(--tc-text-secondary); overflow-wrap: anywhere; }
.foot { padding-top: 12px; border-top: 1px solid var(--app-border); }
.link { text-decoration: underline; text-underline-offset: 3px; }
</style>
