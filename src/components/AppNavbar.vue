<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const menuOpen = ref(false)

function handleScroll() {
  scrolled.value = window.scrollY > 24
}

function scrollTo(id) {
  menuOpen.value = false
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <nav :class="['navbar', { 'navbar--scrolled': scrolled }]">
    <div class="nav-inner container">
      <!-- Logo -->
      <a href="#" class="nav-logo" @click.prevent="scrollTo('top')">
        <div class="logo-icon">
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
            <path d="M13 1.5L24.5 7.75V19.25L13 25.5L1.5 19.25V7.75L13 1.5Z"
              fill="url(#logo-grad)" stroke="rgba(99,102,241,0.5)" stroke-width="0.5"/>
            <path d="M13 6L19.5 9.75V17.25L13 21L6.5 17.25V9.75L13 6Z"
              fill="rgba(255,255,255,0.08)"/>
            <path d="M13 10.5L16.5 12.5V16.5L13 18.5L9.5 16.5V12.5L13 10.5Z"
              fill="white" opacity="0.9"/>
            <defs>
              <linearGradient id="logo-grad" x1="1.5" y1="1.5" x2="24.5" y2="25.5" gradientUnits="userSpaceOnUse">
                <stop stop-color="#6366f1"/>
                <stop offset="1" stop-color="#22d3ee"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <span class="logo-text">HubFinance</span>
      </a>

      <!-- Desktop links -->
      <div class="nav-links">
        <button @click="scrollTo('features')">Features</button>
        <button @click="scrollTo('how-it-works')">How it Works</button>
        <button @click="scrollTo('waitlist')">Pricing</button>
      </div>

      <!-- Desktop CTA -->
      <div class="nav-actions">
        <a href="#waitlist" class="btn btn-primary nav-cta" @click.prevent="scrollTo('waitlist')">
          Join the Beta
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2.5 7H11.5M8 3.5L11.5 7L8 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>

      <!-- Mobile hamburger -->
      <button class="hamburger" @click="menuOpen = !menuOpen" :aria-label="menuOpen ? 'Close menu' : 'Open menu'">
        <span :class="{ open: menuOpen }"></span>
        <span :class="{ open: menuOpen }"></span>
        <span :class="{ open: menuOpen }"></span>
      </button>
    </div>

    <!-- Mobile drawer -->
    <div :class="['mobile-menu', { 'mobile-menu--open': menuOpen }]">
      <button @click="scrollTo('features')">Features</button>
      <button @click="scrollTo('how-it-works')">How it Works</button>
      <button @click="scrollTo('waitlist')">Pricing</button>
      <a href="#waitlist" class="btn btn-primary" style="margin-top:8px;justify-content:center;"
        @click.prevent="scrollTo('waitlist')">Join the Global Beta</a>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  inset: 0 0 auto;
  z-index: 200;
  padding: 18px 0;
  transition: all 0.25s ease;
}

.navbar--scrolled {
  background: rgba(2, 2, 8, 0.88);
  backdrop-filter: blur(24px) saturate(160%);
  border-bottom: 1px solid var(--border);
  padding: 13px 0;
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

/* Logo */
.nav-logo {
  display: flex;
  align-items: center;
  gap: 9px;
  flex-shrink: 0;
}

.logo-icon {
  display: flex;
  align-items: center;
  filter: drop-shadow(0 0 8px rgba(99, 102, 241, 0.4));
}

.logo-text {
  font-size: 16px;
  font-weight: 700;
  color: var(--text);
  letter-spacing: -0.025em;
}

/* Desktop nav links */
.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-links button {
  background: none;
  border: none;
  padding: 7px 14px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-2);
  cursor: pointer;
  border-radius: 8px;
  transition: all var(--transition);
  letter-spacing: -0.01em;
}

.nav-links button:hover {
  color: var(--text);
  background: rgba(255, 255, 255, 0.05);
}

/* CTA */
.nav-cta {
  font-size: 13.5px;
  padding: 9px 18px;
}

/* Hamburger */
.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.hamburger span {
  display: block;
  width: 22px;
  height: 1.5px;
  background: var(--text-2);
  border-radius: 2px;
  transition: all 0.22s ease;
  transform-origin: center;
}

.hamburger span.open:nth-child(1) { transform: translateY(6.5px) rotate(45deg); }
.hamburger span.open:nth-child(2) { opacity: 0; transform: scaleX(0); }
.hamburger span.open:nth-child(3) { transform: translateY(-6.5px) rotate(-45deg); }

/* Mobile menu */
.mobile-menu {
  display: none;
  flex-direction: column;
  padding: 12px 28px 20px;
  border-top: 1px solid var(--border);
  gap: 4px;
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
}

.mobile-menu button {
  background: none;
  border: none;
  padding: 12px 0;
  font-size: 15px;
  font-weight: 500;
  color: var(--text-2);
  cursor: pointer;
  text-align: left;
  border-bottom: 1px solid var(--border);
  transition: color var(--transition);
}

.mobile-menu button:hover { color: var(--text); }

@media (max-width: 768px) {
  .nav-links, .nav-actions { display: none; }
  .hamburger { display: flex; }
  .mobile-menu { display: flex; }
  .mobile-menu--open { max-height: 280px; }
}
</style>
