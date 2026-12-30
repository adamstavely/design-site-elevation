/**
 * Theme side of the Markdown blocks. In docs/.vitepress/theme/index.js:
 *
 *   import { installDesignBlocks } from './design-blocks/install.js'
 *   enhanceApp({ app }) { installDesignBlocks(app, { UiButton, UiTabs }) }
 *
 * and in Layout.vue's <script setup>:
 *
 *   import { useDesignBlocks } from './design-blocks/install.js'
 *   useDesignBlocks()
 */
import { onContentUpdated } from 'vitepress';
import { h, onBeforeUnmount, provide } from 'vue';
import { enhanceBlocks } from './enhance.js';
import DocHero from './DocHero.vue';
import DocSpot from './DocSpot.vue';
import './blocks.css';
import './guide-blocks.css';
import './page-frame.css';
import './data-viz/data-viz.css';

// The pages' own pictures: demos/ReportsScreen.vue is <ReportsScreen /> in a page
const demos = import.meta.glob('./demos/*.vue', { eager: true, import: 'default' });
// The Data viz guides' pictures, made with the app's kit: data-viz/TypeMatrix.vue is <TypeMatrix />
const dataViz = import.meta.glob('./data-viz/*.vue', { eager: true, import: 'default' });

/** Keeps the page's text styles off a picture, and gives it the numbers of the sources it cites */
const kitPicture = (picture) => ({
  inheritAttrs: false,
  setup(_, { attrs }) {
    const { cites = {}, ...props } = attrs;
    provide('guide-cites', { cites, shown: new Set() });
    return () => h('div', { class: 'vp-raw' }, h(picture, props));
  },
});

/**
 * Registers the components pages can use. `components` are the kit
 * components previews and anatomy blocks may name, e.g. { UiButton }.
 */
export function installDesignBlocks(app, components = {}) {
  app.component('DocHero', DocHero);
  app.component('DocSpot', DocSpot);
  for (const [file, demo] of Object.entries(demos)) app.component(file.match(/(\w+)\.vue$/)[1], demo);
  for (const [file, picture] of Object.entries(dataViz)) app.component(file.match(/(\w+)\.vue$/)[1], kitPicture(picture));
  for (const [name, component] of Object.entries(components)) app.component(name, component);
}

/** Wires up the interactive blocks on every page, and tidies up before the next one */
export function useDesignBlocks(selector = '.vp-doc') {
  let cleanup = null;
  onContentUpdated(() => {
    cleanup?.();
    cleanup = enhanceBlocks(document.querySelector(selector));
  });
  onBeforeUnmount(() => cleanup?.());
}
