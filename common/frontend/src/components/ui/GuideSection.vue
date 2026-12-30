<template>
  <section :id="id" class="guide-section" :class="{ 'guide-section-divided': divided }" :aria-labelledby="`${id}-title`" tabindex="-1">
    <h2 :id="`${id}-title`" class="guide-section-title">{{ title }}</h2>
    <p v-if="description || $slots.description" class="guide-section-description"><slot name="description">{{ description }}</slot></p>
    <slot />
  </section>
</template>

<script setup>
/** A section of a guide in the reading column beside a PageAside, which links to it by `id`. Closer together than PageSection, like the guidance site's pages. */
defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
  /** A line under the title. Use the slot of the same name for one with more than words in it */
  description: { type: String, default: '' },
  /** A hairline above the section; use on every section after the first */
  divided: { type: Boolean, default: false },
});
</script>

<style scoped>
.guide-section {
  @apply pt-9 scroll-mt-20 focus:outline-none;
}
.guide-section-divided {
  @apply mt-9 pt-6 border-t border-line;
}
.guide-section-title {
  @apply mb-3.5 text-xl font-semibold tracking-tight text-ink-strong;
}
.guide-section-description {
  @apply -mt-1 mb-4 text-md text-ink-secondary;
}
</style>
