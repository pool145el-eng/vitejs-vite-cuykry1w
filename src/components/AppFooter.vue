<script setup>
const links = {
  Product: ['Features', 'How it Works', 'Pricing', 'Changelog'],
  Company: ['About', 'Blog', 'Careers', 'Press Kit'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
  Connect: ['Twitter / X', 'LinkedIn', 'Discord', 'GitHub'],
}
</script>

<template>
  <footer class="footer">
    <div class="footer-sep"></div>

    <div class="container footer-inner">
      <!-- Brand column -->
      <div class="footer-brand">
        <div class="footer-logo">
          <svg width="24" height="24" viewBox="0 0 26 26" fill="none">
            <path d="M13 1.5L24.5 7.75V19.25L13 25.5L1.5 19.25V7.75L13 1.5Z"
              fill="url(#footer-logo-grad)" stroke="rgba(99,102,241,0.5)" stroke-width="0.5"/>
            <path d="M13 6L19.5 9.75V17.25L13 21L6.5 17.25V9.75L13 6Z"
              fill="rgba(255,255,255,0.08)"/>
            <path d="M13 10.5L16.5 12.5V16.5L13 18.5L9.5 16.5V12.5L13 10.5Z"
              fill="white" opacity="0.9"/>
            <defs>
              <linearGradient id="footer-logo-grad" x1="1.5" y1="1.5" x2="24.5" y2="25.5" gradientUnits="userSpaceOnUse">
                <stop stop-color="#6366f1"/>
                <stop offset="1" stop-color="#22d3ee"/>
              </linearGradient>
            </defs>
          </svg>
          <span>HubFinance</span>
        </div>
        <p class="footer-tagline">
          The digital workspace for global solopreneurs.
          Finish work. Get paid. Instantly.
        </p>
        <div class="footer-badge">
          <span class="badge-dot"></span>
          Beta launching soon
        </div>
      </div>

      <!-- Link columns -->
      <div class="footer-links">
        <div
          v-for="(items, group) in links"
          :key="group"
          class="footer-col"
        >
          <h4 class="footer-col-title">{{ group }}</h4>
          <ul>
            <li v-for="item in items" :key="item">
              <a href="#" @click.prevent>{{ item }}</a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="footer-bottom">
      <div class="container footer-bottom-inner">
        <p class="footer-copy">
          © 2026 HubFinance, Inc. Built with ♥ for solopreneurs worldwide.
        </p>
        <div class="footer-bottom-links">
          <a href="#" @click.prevent>Privacy</a>
          <a href="#" @click.prevent>Terms</a>
          <a href="#" @click.prevent>Cookies</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  background: var(--bg-surface);
}

.footer-sep {
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border-strong), transparent);
}

/* Main content */
.footer-inner {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 80px;
  padding-top: 64px;
  padding-bottom: 64px;
}

/* Brand */
.footer-logo {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 14px;
  font-size: 16px;
  font-weight: 700;
  color: var(--text);
  letter-spacing: -0.025em;
}

.footer-tagline {
  font-size: 13.5px;
  color: var(--text-2);
  line-height: 1.65;
  max-width: 220px;
  margin-bottom: 20px;
}

.footer-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 12px;
  background: var(--indigo-subtle);
  border: 1px solid var(--indigo-border);
  border-radius: 100px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--indigo-light);
}

/* Links grid */
.footer-links {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
}

.footer-col-title {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text);
  margin-bottom: 16px;
}

.footer-col ul {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-col ul a {
  font-size: 13.5px;
  color: var(--text-2);
  transition: color var(--transition);
}

.footer-col ul a:hover {
  color: var(--text);
}

/* Bottom bar */
.footer-bottom {
  border-top: 1px solid var(--border);
}

.footer-bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 20px;
  padding-bottom: 20px;
}

.footer-copy {
  font-size: 12.5px;
  color: var(--text-3);
}

.footer-bottom-links {
  display: flex;
  gap: 20px;
}

.footer-bottom-links a {
  font-size: 12.5px;
  color: var(--text-3);
  transition: color var(--transition);
}

.footer-bottom-links a:hover {
  color: var(--text-2);
}

/* Responsive */
@media (max-width: 960px) {
  .footer-inner {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .footer-links {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .footer-inner { padding-top: 48px; padding-bottom: 48px; }
  .footer-links { grid-template-columns: repeat(2, 1fr); gap: 24px; }
  .footer-bottom-inner { flex-direction: column; gap: 10px; text-align: center; }
}
</style>
