<template>
  <div class="home">
    <HomeHero />

    <div class="home-wrap home-sections">
      <PageSection title="Made for how you work" description="Paths through the system for each discipline.">
        <HomeRoles />
      </PageSection>

      <PageSection title="What you see is what you build" description="These components use the same tokens the products ship with, so the docs can't drift from production.">
        <HomeButtonDemo />
      </PageSection>

      <PageSection title="Popular tools" description="Check, generate and convert without leaving the system.">
        <template #actions>
          <UiLink to="/tools" arrow>All tools</UiLink>
        </template>
        <ul class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <li v-for="tool in tools" :key="tool.to">
            <router-link :to="tool.to" class="home-card">
              <HomeToolPreview :kind="tool.preview" />
              <span class="block px-6 pt-4 pb-6">
                <span class="home-card-title block">{{ tool.title }}</span>
                <span class="home-card-body block">{{ tool.body }}</span>
              </span>
            </router-link>
          </li>
        </ul>
      </PageSection>
    </div>

    <HomeGoFurther />
  </div>
</template>

<script setup>
import { PageSection, UiLink } from '../components/ui';
import HomeButtonDemo from '../components/home/HomeButtonDemo.vue';
import HomeGoFurther from '../components/home/HomeGoFurther.vue';
import HomeHero from '../components/home/HomeHero.vue';
import HomeRoles from '../components/home/HomeRoles.vue';
import HomeToolPreview from '../components/home/HomeToolPreview.vue';
import { tools } from '../components/home/home-content.js';
import '../components/home/home.css';
</script>

<style scoped>
/* isolate: the hero's blue sits behind the page's content but in front of its background */
.home {
  @apply min-h-full isolate bg-surface text-ink;
}

/* Half of PageSection's usual space between sections. The first keeps its full space below the hero */
.home .home-sections > * {
  @apply pb-7 md:pb-8;
}
.home .home-sections > :not(:first-child) {
  @apply pt-7 md:pt-8;
}
</style>
