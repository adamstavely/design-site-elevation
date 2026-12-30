<template>
  <router-link v-if="page.to" :to="page.to" class="overview-link"><slot>{{ page.title }}</slot></router-link>
  <a v-else-if="page.href" :href="page.href" target="_blank" rel="noopener noreferrer" class="overview-link"><slot>{{ page.title }}</slot><span class="sr-only"> (opens in a new tab)</span></a>
  <button v-else type="button" class="overview-link" @click="page.action()"><slot>{{ page.title }}</slot></button>
</template>

<script setup>
/** One entry on an overview page: { title } with `to` (a page here), `href` (a site that opens in a new tab) or `action` (opens a dialog, so it's a button) */
defineProps({
  page: { type: Object, required: true },
});
</script>

<style scoped>
.overview-link {
  @apply text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 outline-focus;
}
</style>
