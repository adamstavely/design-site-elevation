<template>
  <OverviewPage
    eyebrow="Design and build"
    title="Artificial intelligence"
    lead="How to design AI features people can understand, check and control, and the AI tools built into this design system."
    spot="ai/artificial-intelligence"
    :find="{ title: 'Find guidance from the conversation', description: 'Every part of an AI feature has a page behind it. Start from the part you’re working on.' }"
    :parts="parts"
    :pages="pages"
    :related="related"
    related-text="The rest of what an AI feature needs."
  >
    <template #picture><AiConversation /></template>
    <template #more>
      <PageSection title="AI in the design system" description="Tools here that use Claude. They need an Anthropic key on the server." class="overview-section">
        <ul class="grid sm:grid-cols-2 gap-4">
          <li v-for="tool in tools" :key="tool.to"><OverviewCard :page="tool" /></li>
        </ul>
      </PageSection>
    </template>
  </OverviewPage>
</template>

<script setup>
import OverviewCard from '../components/overview/OverviewCard.vue';
import OverviewPage from '../components/overview/OverviewPage.vue';
import AiConversation from '../components/overview/pictures/AiConversation.vue';
import { PageSection } from '../components/ui';
import { SECTIONS } from '../data/sections.js';

// Each part of the picture, then the pages about it
const parts = [
  ['Who’s helping', 'Identity and persona', 'Agent roles and mental models'],
  ['The request', 'Designing for generative AI'],
  ['While it works', 'AI patterns', 'Designing for agentic experiences', 'Human-machine teaming'],
  ['The answer', 'Content and microcopy', 'Feedback and observability'],
  ['Something to act on', 'Designing for MCP UI', 'AI components'],
  ['Changing your mind', 'Safe exploration', 'AI safety and quality', 'Fallback and error states'],
  ['What it remembers', 'Memory and personalization'],
  ['AI colors', 'AI tokens'],
];

const pages = [
  { title: 'AI patterns', to: '/ai/patterns' },
  { title: 'AI components', to: '/ai/components' },
  { title: 'AI tokens', to: '/tokens/ai-builder' },
  { title: 'Designing for generative AI', to: '/guidelines/ai/designing-for-generative-ai' },
  { title: 'Designing for agentic experiences', to: '/guidelines/ai/designing-for-agentic-experiences' },
  { title: 'Designing for MCP UI', to: '/guidelines/ai/designing-for-mcp-ui' },
  { title: 'Agent roles and mental models', to: '/guidelines/ai/agent-roles-mental-models' },
  { title: 'Human-machine teaming', to: '/guidelines/ai/human-machine-teaming' },
  { title: 'Identity and persona', to: '/guidelines/ai/identity-persona' },
  { title: 'Memory and personalization', to: '/guidelines/ai/memory-personalization' },
  { title: 'Content and microcopy', to: '/guidelines/ai/content-microcopy' },
  { title: 'Feedback and observability', to: '/guidelines/ai/feedback-observability' },
  { title: 'Fallback and error states', to: '/guidelines/ai/fallback-error-states' },
  { title: 'Safe exploration', to: '/guidelines/ai/safe-exploration' },
  { title: 'AI safety and quality', to: '/guidelines/ai/ai-safety-quality' },
  { title: 'AI suggestions', to: '/ai-suggestions' },
  { title: 'Alt text generator', to: '/tools/alt-text-generator' },
];

const tools = [
  { title: 'AI suggestions', to: '/ai-suggestions', spot: 'ai/ai-components', body: 'Paste component code and Claude checks it against this design system.' },
  { title: 'Alt text generator', to: '/tools/alt-text-generator', spot: 'tools/alt-text-generator', body: 'Upload an image and Claude suggests alt text you can edit.' },
];

const related = [SECTIONS.guidelines, SECTIONS.patterns, SECTIONS.components, SECTIONS.hcd];
</script>
