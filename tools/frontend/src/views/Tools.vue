<template>
  <OverviewPage
    v-model:doc-link="docLink"
    eyebrow="Design and build"
    title="Tools"
    lead="Small tools for color, type, layout, images and code, from gradient generators to contrast checkers."
    spot="site/tools"
    :find="{ title: 'Find a tool from the page', description: 'Start from the part you’re making.' }"
    :parts="parts"
    :pages="pages"
    :related="related"
    related-text="More tools, in the sections they belong to."
  >
    <template #picture><ParkPasses /></template>
    <template #more>
      <PageSection title="Creative tools, A to Z" class="overview-section">
        <template #description>
          Creative tools<template v-if="credit">, <ToolcraftCredit :credit="credit" /></template>. Each one opens in a new tab.
        </template>
        <OverviewIndex :pages="creativeTools" />
      </PageSection>
    </template>
  </OverviewPage>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import OverviewIndex from '../components/overview/OverviewIndex.vue';
import OverviewPage from '../components/overview/OverviewPage.vue';
import ParkPasses from '../components/overview/pictures/ParkPasses.vue';
import ToolcraftCredit from '../components/toolcraft/ToolcraftCredit.vue';
import { PageSection } from '../components/ui';
import { SECTIONS } from '../data/sections.js';
import { isToolBuilt, toolcraftCredit, toolcraftTools, toolUrl } from '../services/toolcraftTools.js';

const route = useRoute();

// Toolcraft tools open in a new tab; a tool that isn't built would open a 404,
// so the list says so instead of linking.
const credit = toolcraftCredit();
const built = reactive({});
onMounted(() => {
  toolcraftTools.forEach(async (tool) => {
    built[tool.id] = await isToolBuilt(tool);
  });
});
const creativeTools = computed(() =>
  toolcraftTools.map((tool) =>
    built[tool.id] === false ? { title: tool.title, note: 'Not built yet: run npm run tools:build, then reload.' } : { title: tool.title, href: toolUrl(tool) },
  ),
);

// /tools/references/* shows that reference document in place of the page
const docLink = ref(null);
watch(
  () => route.path,
  (path) => {
    if (path.startsWith('/tools/references/')) docLink.value = path;
    else if (path === '/tools' || path === '/tools/') docLink.value = null;
  },
  { immediate: true },
);

// Each part of the picture, then the pages about it
const parts = [
  ['Color', 'Palette builder', 'Gradient generator', 'Color scale generator', 'Color converter'],
  ['Can people read it?', 'Color contrast checker', 'APCA calculator', 'Plain-language checker'],
  ['Stand-in words', 'Lorem ipsum generator', 'SVG placeholder text'],
  ['Images', 'Alt text generator', 'Image compressor', 'Image converter'],
  ['Video and motion', 'Photosensitivity analysis', 'CSS animation generator'],
  ['Shape and space', 'Box shadow generator', 'Border radius generator', 'Spacing scale generator', 'PX unit converter'],
  ['Charts', 'Chart builder'],
  ['Code', 'SEO tagging generator', 'CSS converter', 'HTML viewer', 'HTML escaper'],
];

const pages = [
  { title: 'Gradient generator', to: '/tools/gradient-generator' },
  { title: 'Palette builder', to: '/palette-builder' },
  { title: 'Lorem ipsum generator', to: '/tools/lorem-ipsum' },
  { title: 'Plain-language checker', to: '/tools/plain-language' },
  { title: 'SVG placeholder text', to: '/tools/svg-placeholder-text' },
  { title: 'SEO tagging generator', to: '/tools/seo-tagging' },
  { title: 'Color scale generator', to: '/tools/color-scale' },
  { title: 'Color converter', to: '/tools/color-converter' },
  { title: 'Color contrast checker', to: '/tools/color-contrast' },
  { title: 'APCA calculator', to: '/tools/apca-calculator' },
  { title: 'Photosensitivity analysis', to: '/tools/photosensitivity' },
  { title: 'Image converter', to: '/tools/png-to-ico' },
  { title: 'Alt text generator', to: '/tools/alt-text-generator' },
  { title: 'PX unit converter', to: '/tools/px-converter' },
  { title: 'CSS converter', to: '/tools/css-converter' },
  { title: 'HTML viewer', to: '/tools/html-viewer' },
  { title: 'HTML escaper', to: '/tools/html-escaper' },
  { title: 'Image compressor', to: '/tools/image-compressor' },
  { title: 'Chart builder', to: '/tools/chart-builder' },
  { title: 'Spacing scale generator', to: '/tools/spacing-scale' },
  { title: 'Box shadow generator', to: '/tools/box-shadow' },
  { title: 'Border radius generator', to: '/tools/border-radius' },
  { title: 'CSS animation generator', to: '/tools/css-animation' },
];

const related = [SECTIONS.dataViz, SECTIONS.tokens, SECTIONS.assets, SECTIONS.hcd];
</script>
