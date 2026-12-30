<template>
  <OverviewPage
    pages-title="Where to go"
    eyebrow="Work together"
    title="Review"
    lead="Share a design with your team, gather feedback and track it to approval."
    spot="site/review"
    :find="{ title: 'What happens in a review', description: 'One design, from the first share to approval.' }"
    :parts="parts"
    :pages="pages"
    :related="related"
    related-text="Check your own work first."
  >
    <template #picture><DesignReview /></template>
    <template #actions>
      <UiButton variant="primary" icon="circle-plus" @click="requestReview">Request review</UiButton>
    </template>
  </OverviewPage>

  <RequestReviewDialog v-model="showRequestReview" />
</template>

<script setup>
import { ref } from 'vue';
import OverviewPage from '../components/overview/OverviewPage.vue';
import DesignReview from '../components/overview/pictures/DesignReview.vue';
import RequestReviewDialog from '../components/review-ui/RequestReviewDialog.vue';
import { UiButton } from '../components/ui';
import { SECTIONS } from '../data/sections.js';

const showRequestReview = ref(false);
const requestReview = () => {
  showRequestReview.value = true;
};

// Each part of the picture, then the pages about it
const parts = [
  ['Share a design', 'Request review'],
  ['Get feedback', 'My requested reviews'],
  { title: 'Compare versions', text: 'See what changed, side by side.' },
  ['Get it approved', 'Review management'],
];

const pages = [
  // Opens a dialog, so it's a button rather than a link
  { title: 'Request review', action: requestReview, spot: 'research/user-studies', body: 'Upload your design and ask your team for feedback.' },
  { title: 'My requested reviews', to: '/review/my-requests', spot: 'site/review-kanban', body: 'Every review you’ve asked for.' },
  { title: 'Review management', to: '/review/management', spot: 'admin/admin-dashboard', body: 'Manage reviews, people and settings.' },
];

const related = [
  SECTIONS.guidelines,
  { title: 'Accessibility', to: '/guidelines/accessibility', body: 'Meeting WCAG 2.2 AA.', spot: 'foundations/accessibility' },
  { title: 'Heuristic evaluation', to: '/tools/heuristic-evaluation', body: 'Check a screen against ten known rules.', spot: 'research/heuristic-evaluation' },
  SECTIONS.hcd,
];
</script>
