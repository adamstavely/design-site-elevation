<template>
  <DocDemo label="A travel page with a key beside each part. R for a region, such as the menu. H for a heading, Your trips. Tab for a link, See past trips. F for a form field, Find a trip. B for a button, Search. G for a picture. T for a table of cities and dates.">
    <div class="page">
      <p class="bar"><strong>Travel</strong><span>Trips</span><span>Help</span><kbd class="edge">R</kbd></p>
      <div class="body">
        <p class="title">Your trips <kbd>H</kbd></p>
        <p class="line">Three trips this year. <span class="link">See past trips</span> <kbd>Tab</kbd></p>
        <div class="columns">
          <div class="side">
            <div><p class="label">Find a trip</p><p class="field"><kbd class="edge">F</kbd></p></div>
            <p class="line"><UiButton size="sm" variant="primary">Search</UiButton> <kbd>B</kbd></p>
            <p class="picture"><AppIcon name="image" /><kbd class="edge">G</kbd></p>
          </div>
          <div class="table">
            <p v-for="[city, date] in ROWS" :key="city"><span>{{ city }}</span><span>{{ date }}</span></p>
            <kbd class="edge">T</kbd>
          </div>
        </div>
      </div>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';

/** Which JAWS key goes to which part of a page: the picture at the top of JAWS commands */
const ROWS = [['City', 'Date'], ['Boston', 'May 4'], ['Denver', 'June 12'], ['Austin', 'July 20']];
</script>

<style scoped>
.page { max-width: 670px; margin: 0 auto; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 13px; color: var(--tc-text-secondary); }
strong, .title, .label { font-weight: 600; color: var(--tc-text-strong); }
kbd { display: inline-block; min-width: 26px; box-sizing: border-box; padding: 3px 8px; border-radius: var(--app-radius-md); background: var(--app-action); box-shadow: 0 0 0 3px var(--tc-surface-raised); font: 500 12px/18px var(--tc-font-mono); color: var(--app-text-on-action); text-align: center; }
.edge { position: absolute; right: -16px; top: 50%; transform: translateY(-50%); }
.bar { position: relative; display: flex; gap: 20px; padding: 14px 20px; border-bottom: 1px solid var(--app-border); }
.body { display: grid; gap: 14px; padding: 20px; }
.title { display: flex; align-items: center; gap: 14px; font-size: 22px; line-height: 28px; }
.line { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; }
.title + .line { margin-top: -8px; gap: 6px; }
.link { margin-right: 10px; color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
.columns { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: 44px; }
.side { display: grid; align-content: start; gap: 14px; }
.field { position: relative; height: 32px; box-sizing: border-box; margin-top: 5px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-field); }
.picture { position: relative; display: grid; place-items: center; height: 74px; border-radius: var(--app-radius-lg); background: var(--tc-fill-default); }
.picture .app-icon { font-size: 22px; }
.table { position: relative; align-self: start; border: 1px solid var(--app-border); border-radius: var(--app-radius-lg); color: var(--tc-text-primary); }
.table p { display: grid; grid-template-columns: 1fr 1fr; padding: 11px 14px; }
.table p + p { border-top: 1px solid var(--app-border); }
.table p:first-child { background: var(--tc-surface-sunken); font-weight: 600; border-radius: var(--app-radius-lg) var(--app-radius-lg) 0 0; }
.table .edge { top: 21px; }
@media (max-width: 640px) { .columns { grid-template-columns: minmax(0, 1fr); gap: 18px; } .edge { right: -8px; } }
</style>
