<template>
  <div class="app-layout">
    <AppSidebar />
    <main class="main-content">
      <AppHero />
      <AppAbout />
      <AppSkills />
      <AppExperience />
      <AppPortfolio />
      <AppTestimonials />
      <AppContact />
      <AppFooter />
    </main>
    <AppBackToTop />
  </div>
</template>

<script setup>
import AppSidebar from './components/AppSidebar.vue'
import AppHero from './components/AppHero.vue'
import AppAbout from './components/AppAbout.vue'
import AppSkills from './components/AppSkills.vue'
import AppExperience from './components/AppExperience.vue'
import AppPortfolio from './components/AppPortfolio.vue'
import AppTestimonials from './components/AppTestimonials.vue'
import AppContact from './components/AppContact.vue'
import AppFooter from './components/AppFooter.vue'
import AppBackToTop from './components/AppBackToTop.vue'
</script>

<style>
.app-layout {
  display: flex;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  margin-left: var(--sidebar-width);
  background: var(--color-surface-light);
}

@media (max-width: 768px) {
  .main-content {
    margin-left: 0;
  }
}
</style>
