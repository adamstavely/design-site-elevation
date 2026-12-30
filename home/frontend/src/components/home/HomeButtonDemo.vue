<template>
  <div class="demo">
    <div class="demo-about">
      <SpotArt name="foundations/component-button" size="md" />
      <div class="demo-about-text">
        <h3 class="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span class="text-md font-semibold text-ink-strong">Button</span>
          <span class="font-code text-xs font-normal text-ink-muted">@design-system/button</span>
          <UiPill tone="accent">Stable</UiPill>
        </h3>
        <p class="mt-1 text-sm text-ink-secondary">Triggers an action. Primary, secondary and ghost variants in one size, with loading and icon states.</p>
      </div>
      <UiLink to="/components" arrow>Browse components</UiLink>
    </div>

    <div class="demo-body">
      <div class="demo-stage home-paper">
        <!-- The real component, shown rather than used. The measurements are drawn around it -->
        <div class="specimen" inert>
          <span class="guide guide-x"></span>
          <span class="guide guide-y"></span>
          <div class="specimen-button">
            <UiButton :variant="variant.value" :loading="loading" trailing-icon="arrow-right">Get started</UiButton>
          </div>
          <span class="rule-x"><b>padding 0 {{ buttonSize.padding }}px</b></span>
          <span class="rule-y"><b>{{ buttonSize.height }}px<small>One size</small></b></span>
          <span class="note note-shape">
            <b>rounded-control<small>6px corners</small></b>
            <svg viewBox="0 0 40 44"><path d="M0 8H10L34 38" /><circle cx="34" cy="38" r="4.5" /></svg>
          </span>
          <span class="note note-fill">
            <b>{{ variant.fill }}<small>{{ variant.note }}</small></b>
            <svg viewBox="0 0 110 50"><path d="M0 42H52L104 6" /><circle cx="104" cy="6" r="4.5" /></svg>
          </span>
          <span class="note note-type">
            <svg viewBox="0 0 96 66"><path d="M6 6 52 58H96" /><circle cx="6" cy="6" r="4.5" /></svg>
            <b>14px / 500<small>Inter, from the type scale</small></b>
          </span>
        </div>
        <span class="absolute right-4 top-3 font-code text-xs text-ink-muted">Shown at 2×</span>
      </div>
      <div class="demo-controls">
        <UiSegmented v-model="variantName" :options="buttonVariants" aria-label="Variant" />
        <UiSwitch v-model="loading" label="Loading" />
      </div>
      <div class="demo-code">
        <p class="demo-code-head">Code</p>
        <pre class="demo-pre"><code>&lt;<span class="tag">Button</span>
  variant=<span class="string">"{{ variant.value }}"</span>
  trailing-icon=<span class="string">"arrow-right"</span>{{ loading ? '\n  loading' : '' }}
&gt;
  Get started
&lt;/<span class="tag">Button</span>&gt;</code></pre>
      </div>
      <ul class="demo-tokens" aria-label="Tokens in use">
        <li><span class="swatch" :class="variant.fillClass"></span>{{ variant.fill }}</li>
        <li><span class="swatch" :class="variant.textClass"></span>{{ variant.text }}</li>
      </ul>
    </div>

    <ol class="demo-steps">
      <li><span><strong>Install the tokens</strong> so color, type and space come from one place.</span></li>
      <li><span><strong>Compose the components</strong> rather than restyling them, and pass props like <UiCode>variant</UiCode> and <UiCode>loading</UiCode>.</span></li>
      <li><span><strong>Check accessibility</strong> with the contrast and APCA tools before you ship.</span></li>
    </ol>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';
import { SpotArt, UiButton, UiPill, UiCode, UiLink, UiSegmented, UiSwitch } from '../ui';
import { buttonSize, buttonVariants } from './home-content.js';

/** The real UiButton with controls, its measurements, and the code that makes it */
const variantName = ref('primary');
const loading = ref(false);

const variant = computed(() => buttonVariants.find((v) => v.value === variantName.value));
</script>

<style scoped>
.demo {
  @apply overflow-hidden border bg-surface;
  border-color: var(--home-edge);
  border-radius: var(--app-radius-xl);
}
.demo-about {
  @apply flex flex-wrap items-center gap-x-3.5 gap-y-2.5 py-4 pl-4 pr-6 border-b;
  border-color: var(--home-edge);
}
.demo-about-text {
  flex: 1 1 14rem;
}
.demo-body {
  @apply grid;
}
.demo-stage {
  @apply grid place-items-center min-w-0 overflow-hidden;
  min-height: 21.5rem;
}
/* The strip under the button and its code */
.demo-controls,
.demo-tokens {
  @apply flex flex-wrap items-center gap-y-3 py-3.5 border-t bg-surface;
  border-color: var(--home-edge);
}

.demo-controls {
  @apply gap-x-4 px-4;
}
.demo-tokens {
  @apply gap-x-3 xl:gap-x-6 px-6 lg:px-4 xl:px-6 font-code text-xs text-ink-secondary;
}
.demo-tokens li {
  @apply flex items-center gap-1.5;
}
.swatch {
  @apply w-4 h-4 xl:w-5 xl:h-5 rounded-mark border border-line-control;
}

/* The drawing. Lengths outside .specimen-button are the drawing's own */
.specimen {
  @apply relative mb-3.5;
  color: var(--home-ink);
}
.specimen-button {
  zoom: 2;
}
.specimen b {
  @apply block font-code text-xs font-medium whitespace-nowrap;
}
.specimen small {
  @apply block font-ui text-xs font-normal text-ink-secondary;
}
.guide {
  @apply absolute;
  border: 0 dashed var(--home-guide);
}
.guide-x {
  inset: 0 -2.875rem;
  border-width: 1px 0;
}
.guide-y {
  inset: -2.875rem 0;
  border-width: 0 1px;
}
.rule-x,
.rule-y {
  @apply absolute border-0 border-solid border-current;
}
.rule-x {
  inset: -2.125rem 0 auto;
  height: 0.5625rem;
  border-width: 0 1.5px;
}
.rule-y {
  inset: 0 -2.375rem 0 auto;
  width: 0.5625rem;
  border-width: 1.5px 0;
}
.rule-x::before,
.rule-y::before {
  @apply absolute bg-current;
  content: '';
}
.rule-x::before {
  inset: 0.25rem 0 auto;
  height: 1.5px;
}
.rule-y::before {
  inset: 0 auto 0 0.25rem;
  width: 1.5px;
}
.rule-x b {
  @apply absolute inset-x-0 text-center;
  bottom: 0.9375rem;
}
.rule-y b {
  @apply absolute left-5 top-1/2 -translate-y-1/2;
}
.note {
  @apply absolute flex gap-2;
}
.note svg {
  @apply shrink-0 overflow-visible;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
}
.note circle {
  fill: var(--tc-surface-base);
}
.note-shape {
  @apply text-right;
  right: calc(100% - 0.5rem);
  top: -2.25rem;
}
.note-shape svg {
  width: 2.5rem;
  height: 2.75rem;
}
.note-fill {
  @apply text-right;
  right: calc(100% - 4rem);
  top: calc(100% - 0.375rem);
}
.note-fill svg {
  width: 6.875rem;
  height: 3.125rem;
}
.note-fill b {
  margin-top: 2.0625rem;
}
.note-type {
  left: calc(50% + 2.125rem);
  top: calc(100% - 0.375rem);
}
.note-type svg {
  width: 6rem;
  height: 4.125rem;
}
.note-type b {
  margin-top: 3.0625rem;
}

/* Code, dark in both themes */
.demo-code {
  @apply flex flex-col min-w-0 font-code;
  background: var(--app-code-bg);
  color: var(--app-code-text);
}
.demo-code-head {
  @apply px-6 py-3.5 text-xs border-b;
  border-color: var(--app-code-line);
  color: var(--app-code-muted);
}
.demo-pre {
  @apply p-6 text-sm leading-relaxed whitespace-pre-wrap;
}
.tag {
  color: var(--app-code-tag);
}
.string {
  color: var(--app-code-string);
}

.demo-steps {
  @apply grid border-t text-sm leading-relaxed text-ink-secondary;
  border-color: var(--home-edge);
  counter-reset: step;
}
.demo-steps li {
  @apply flex gap-3 p-6;
  border-color: var(--home-edge);
  counter-increment: step;
}
.demo-steps li + li {
  @apply border-t;
}
.demo-steps li::before {
  @apply flex-none grid place-items-center w-7 h-7 rounded-pill bg-action text-xs font-semibold text-ink-on-action;
  content: counter(step);
}
.demo-steps strong {
  @apply font-semibold text-ink-strong;
}

@media (min-width: 1024px) {
  .demo-body {
    grid-template-columns: minmax(36rem, 1.5fr) minmax(0, 1fr); /* 36rem fits the drawing's labels */
    grid-template-areas: 'stage code' 'controls tokens'; /* one row, so the strip is one height */
  }
  .demo-stage {
    grid-area: stage;
  }
  .demo-controls {
    grid-area: controls;
  }
  .demo-code {
    grid-area: code;
  }
  .demo-tokens {
    grid-area: tokens;
  }
  .demo-code,
  .demo-tokens {
    @apply border-l;
    border-color: var(--home-edge);
  }
  .demo-steps {
    @apply grid-cols-3;
  }
  .demo-steps li + li {
    @apply border-t-0 border-l;
  }
}
/* Phones: only the padding and height fit around the button */
@media (max-width: 767px) {
  .note,
  .rule-y small {
    @apply hidden;
  }
  .specimen {
    @apply mr-14;
  }
  .rule-y {
    right: -1.5rem;
  }
  .rule-y b {
    @apply left-3.5;
  }
}
</style>
