<script setup>
import AppNavbar from './components/AppNavbar.vue'
import HeroSection from './components/HeroSection.vue'
import ProblemSection from './components/ProblemSection.vue'
import FeaturesSection from './components/FeaturesSection.vue'
import HowItWorksSection from './components/HowItWorksSection.vue'
import WaitlistSection from './components/WaitlistSection.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <div class="layout">
    <AppNavbar />
    <main>
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <HowItWorksSection />
      <WaitlistSection />
    </main>
    <AppFooter />
  </div>
</template>

<style>
#app { min-height: 100vh; }
.layout { display: flex; flex-direction: column; min-height: 100vh; }
main { flex: 1; }
</style>
