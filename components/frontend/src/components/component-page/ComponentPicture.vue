<template>
  <!-- The real component, but nothing in a picture can be used: it's inert, and the words beside it say what it shows -->
  <div class="component-picture" :class="{ 'component-picture-focused': picture.focused }" inert>
    <component :is="picture.component" v-bind="picture.props">{{ picture.words }}</component>
  </div>
</template>

<script setup>
/** A small picture of a component, drawn with the component itself so it can't go out of date. */
defineProps({
  /** { component, props, words?, focused? }: `words` go inside it, and `focused` shows it as if someone is using it */
  picture: { type: Object, required: true },
});
</script>

<style scoped>
.component-picture {
  @apply w-full max-w-64 min-w-0 rounded-card border border-line bg-surface-raised p-4 text-left;
}
/* Something inert can't take the focus, so this repeats the look of .ui-control:focus */
.component-picture-focused :deep(.ui-control) {
  @apply border-transparent outline outline-2 outline-offset-0 outline-focus;
}
</style>
