<script setup>
import { ref } from 'vue'

const email = ref('')
const submitted = ref(false)
const loading = ref(false)
const error = ref('')

const perks = [
  { icon: '⚡', text: 'Lifetime discount for beta members' },
  { icon: '🌍', text: 'Early access to global payment rails' },
  { icon: '🎯', text: 'Direct line to the founding team' },
  { icon: '🔓', text: 'No credit card · Free during beta' },
]

async function handleSubmit() {
  error.value = ''
  if (!email.value.trim()) {
    error.value = 'Please enter your email address.'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    error.value = 'Please enter a valid email.'
    return
  }

  loading.value = true
  await new Promise(r => setTimeout(r, 800)) // Simulate network
  loading.value = false
  submitted.value = true
}
</script>

<template>
  <section id="waitlist" class="waitlist-section">
    <!-- Background -->
    <div class="waitlist-bg" aria-hidden="true">
      <div class="wl-glow-1"></div>
      <div class="wl-glow-2"></div>
      <div class="wl-grid"></div>
    </div>

    <div class="container waitlist-inner">
      <!-- Left: Copy -->
      <div class="waitlist-content">
        <div class="section-eyebrow">Join the Beta</div>
        <h2 class="section-title">
          Be first.<br />
          <span class="gradient-text">Get paid faster.</span>
        </h2>
        <p class="section-desc" style="max-width: 420px;">
          Join 1,200+ solopreneurs who are transforming how they manage work and billing.
          The global beta is opening soon — secure your spot now.
        </p>

        <!-- Perks list -->
        <ul class="perks-list">
          <li v-for="perk in perks" :key="perk.text" class="perk-item">
            <span class="perk-icon">{{ perk.icon }}</span>
            <span class="perk-text">{{ perk.text }}</span>
          </li>
        </ul>

        <!-- Social proof avatars -->
        <div class="social-proof">
          <div class="avatars">
            <div class="avatar" style="background: #6366f1; color: white;">S</div>
            <div class="avatar" style="background: #22d3ee; color: #020208;">A</div>
            <div class="avatar" style="background: #34d399; color: #020208;">M</div>
            <div class="avatar" style="background: #fbbf24; color: #020208;">K</div>
            <div class="avatar" style="background: #a78bfa; color: white;">R</div>
          </div>
          <p class="proof-text"><strong>1,200+</strong> solopreneurs already on the list from 40+ countries</p>
        </div>
      </div>

      <!-- Right: Form card -->
      <div class="waitlist-form-card">
        <!-- Glow behind card -->
        <div class="form-card-glow" aria-hidden="true"></div>

        <div class="form-card-inner">
          <div v-if="!submitted">
            <h3 class="form-title">Join the Global Beta</h3>
            <p class="form-subtitle">Reserve your spot. No commitments.</p>

            <div class="form-fields">
              <div class="form-group">
                <label class="form-label">Work Email</label>
                <div class="input-wrap">
                  <svg class="input-icon" width="15" height="15" viewBox="0 0 15 15" fill="none">
                    <path d="M1.5 4A1.5 1.5 0 013 2.5h9A1.5 1.5 0 0113.5 4v7A1.5 1.5 0 0112 12.5H3A1.5 1.5 0 011.5 11V4z" stroke="currentColor" stroke-width="1.1"/>
                    <path d="M1.5 4.5l6 4 6-4" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
                  </svg>
                  <input
                    v-model="email"
                    type="email"
                    placeholder="you@company.com"
                    class="form-input"
                    @keyup.enter="handleSubmit"
                    :disabled="loading"
                    autocomplete="email"
                  />
                </div>
                <p v-if="error" class="form-error">{{ error }}</p>
              </div>

              <button
                class="btn btn-primary btn-lg submit-btn"
                @click="handleSubmit"
                :disabled="loading"
              >
                <svg v-if="loading" class="spin-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1.5A6.5 6.5 0 1114.5 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                <template v-else>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M14 8L4 2.5l2.5 5.5L4 13.5L14 8z" fill="currentColor"/>
                    <path d="M6.5 8H14" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
                  </svg>
                </template>
                {{ loading ? 'Reserving your spot...' : 'Join the Global Beta' }}
              </button>
            </div>

            <div class="form-guarantees">
              <span>✓ No spam, ever</span>
              <span>✓ Unsubscribe anytime</span>
              <span>✓ Free during beta</span>
            </div>
          </div>

          <!-- Success state -->
          <div v-else class="form-success">
            <div class="success-emoji">🎉</div>
            <h3 class="success-heading">You're in!</h3>
            <p class="success-msg">
              Welcome to the HubFinance beta list. We'll send your access details to
              <strong>{{ email }}</strong> when we open your region.
            </p>

            <div class="success-perks">
              <div class="success-perk">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7l2.5 2.5L11.5 3.5" stroke="var(--green)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Beta confirmation sent to your inbox
              </div>
              <div class="success-perk">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7l2.5 2.5L11.5 3.5" stroke="var(--green)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Early access locked in
              </div>
              <div class="success-perk">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7l2.5 2.5L11.5 3.5" stroke="var(--green)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Founding member discount reserved
              </div>
            </div>

            <button class="btn btn-secondary" style="width:100%; margin-top: 20px; justify-content:center;"
              @click="submitted = false; email = ''">
              Add another email
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.waitlist-section {
  padding: 140px 0;
  position: relative;
  overflow: hidden;
}

/* Separator */
.waitlist-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border-strong), transparent);
}

/* Backgrounds */
.waitlist-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.wl-glow-1 {
  position: absolute;
  width: 700px;
  height: 500px;
  top: -100px;
  right: -100px;
  background: radial-gradient(ellipse, rgba(99, 102, 241, 0.14) 0%, transparent 65%);
  filter: blur(60px);
}

.wl-glow-2 {
  position: absolute;
  width: 400px;
  height: 400px;
  bottom: 0;
  left: 10%;
  background: radial-gradient(circle, rgba(34, 211, 238, 0.08) 0%, transparent 70%);
  filter: blur(80px);
}

.wl-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.018) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.018) 1px, transparent 1px);
  background-size: 50px 50px;
  mask-image: radial-gradient(ellipse 70% 80% at 70% 40%, black, transparent);
}

/* Layout */
.waitlist-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 72px;
  align-items: center;
}

/* Content side */
.section-eyebrow { margin-bottom: 12px; }

/* Perks */
.perks-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 28px 0;
}

.perk-item {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: var(--text-2);
}

.perk-icon {
  font-size: 16px;
  width: 28px;
  text-align: center;
  flex-shrink: 0;
}

/* Social proof */
.social-proof {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 0;
  border-top: 1px solid var(--border);
}

.avatars {
  display: flex;
  margin-left: 8px;
}

.avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
  margin-left: -8px;
  flex-shrink: 0;
}

.proof-text {
  font-size: 13px;
  color: var(--text-2);
  line-height: 1.4;
}

.proof-text strong {
  color: var(--text);
}

/* Form card */
.waitlist-form-card {
  position: relative;
}

.form-card-glow {
  position: absolute;
  inset: -30px;
  background: radial-gradient(ellipse at center, var(--indigo-glow) 0%, transparent 65%);
  pointer-events: none;
  z-index: 0;
}

.form-card-inner {
  position: relative;
  z-index: 1;
  background: var(--bg-card);
  border: 1px solid var(--indigo-border);
  border-radius: 20px;
  padding: 36px;
  box-shadow: 0 0 60px rgba(0, 0, 0, 0.5);
}

.form-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--text);
  letter-spacing: -0.03em;
  margin-bottom: 4px;
}

.form-subtitle {
  font-size: 14px;
  color: var(--text-3);
  margin-bottom: 28px;
}

.form-fields { display: flex; flex-direction: column; gap: 14px; }

.form-group { display: flex; flex-direction: column; gap: 7px; }

.form-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-2);
  letter-spacing: 0.02em;
}

.input-wrap {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-3);
  pointer-events: none;
}

.form-input {
  width: 100%;
  height: 48px;
  padding: 0 16px 0 40px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  color: var(--text);
  font-size: 14px;
  outline: none;
  transition: border-color var(--transition), box-shadow var(--transition);
}

.form-input::placeholder { color: var(--text-3); }

.form-input:focus {
  border-color: var(--indigo-border);
  box-shadow: 0 0 0 3px var(--indigo-subtle);
}

.form-input:disabled { opacity: 0.6; cursor: not-allowed; }

.form-error {
  font-size: 12px;
  color: var(--rose);
}

.submit-btn {
  width: 100%;
  justify-content: center;
  gap: 8px;
  height: 50px;
  font-size: 15px;
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none !important;
}

.spin-icon {
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Guarantees */
.form-guarantees {
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 16px;
  font-size: 12px;
  color: var(--text-3);
}

/* Success state */
.form-success { text-align: center; padding: 8px 0; }

.success-emoji {
  font-size: 48px;
  line-height: 1;
  margin-bottom: 16px;
}

.success-heading {
  font-size: 24px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 10px;
}

.success-msg {
  font-size: 14px;
  color: var(--text-2);
  line-height: 1.6;
  margin-bottom: 24px;
}

.success-msg strong {
  color: var(--text);
}

.success-perks {
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-align: left;
  padding: 20px;
  background: var(--green-subtle);
  border: 1px solid var(--green-border);
  border-radius: var(--radius);
}

.success-perk {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  color: var(--text-2);
}

/* Responsive */
@media (max-width: 960px) {
  .waitlist-inner {
    grid-template-columns: 1fr;
    max-width: 520px;
    margin: 0 auto;
    gap: 48px;
  }
}

@media (max-width: 640px) {
  .waitlist-section { padding: 100px 0; }
  .form-card-inner { padding: 24px 20px; }
  .form-guarantees { gap: 10px; }
}
</style>
