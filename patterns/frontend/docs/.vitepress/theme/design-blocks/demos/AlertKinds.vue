<template>
  <DocDemo plain label="Four alerts. Information: office closed Monday, visits start again on Tuesday. Success: your permit is approved, you can print it now, with a Print link. Warning: your permit ends in 5 days, renew it to stay open, with a Renew link. Error: we couldn’t take your payment, your card wasn’t charged, with a Try again link.">
    <div class="kinds"><AlertBox v-for="alert in alerts" :key="alert.tone" v-bind="alert" /></div>
  </DocDemo>
</template>

<script setup>
import AlertBox from './AlertBox.vue';
import DocDemo from './DocDemo.vue';

const alerts = [
  { tone: 'info', title: 'Office closed Monday', text: 'Visits start again on Tuesday.' },
  { tone: 'success', title: 'Your permit is approved', text: 'You can print it now.', action: 'Print' },
  { tone: 'warning', title: 'Your permit ends in 5 days', text: 'Renew it to stay open.', action: 'Renew' },
  { tone: 'danger', title: 'We couldn’t take your payment', text: 'Your card wasn’t charged.', action: 'Try again' },
];
</script>

<style scoped>
.kinds { display: grid; gap: 16px; }
</style>
