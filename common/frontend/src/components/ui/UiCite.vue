<template>
  <sup class="ui-cite"><a :id="again ? undefined : `cite-${number}`" :href="`#source-${number}`" class="ui-cite-link"><span class="sr-only">Source </span>{{ number }}</a></sup>
</template>

<script setup>
/** The number of a source, straight after the words it supports. It links to that source in the page's PageSources. The source links back to the first citation, so give any later ones `again`. */
defineProps({
  number: { type: Number, required: true },
  /** This source is already cited higher on the page */
  again: { type: Boolean, default: false },
});
</script>

<style scoped>
.ui-cite {
  @apply text-xs font-semibold leading-none;
}
.ui-cite-link {
  @apply px-0.5 scroll-mt-24 text-link hover:underline underline-offset-2 rounded-control;
  @apply focus-visible:outline focus-visible:outline-2 outline-focus;
}
</style>
