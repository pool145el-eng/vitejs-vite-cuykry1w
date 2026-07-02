<script setup>
import { ref } from 'vue'

const email = ref('')
const submitted = ref(false)
const error = ref('')

function handleSubmit() {
  error.value = ''
  if (!email.value.trim()) {
    error.value = 'Please enter your email address.'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    error.value = 'Please enter a valid email address.'
    return
  }
  submitted.value = true
}
</script>

<template>
  <section id="top" class="hero">
    <!-- Ambient background glows -->
    <div class="hero-bg" aria-hidden="true">
      <div class="glow glow-center"></div>
      <div class="glow glow-left"></div>
      <div class="glow glow-right"></div>
      <div class="grid-lines"></div>
    </div>

    <div class="container hero-inner">
      <!-- Left: Content -->
      <div class="hero-content">
        <div class="badge" style="margin-bottom: 28px;">
          <span class="badge-dot"></span>
          Global Beta · Now Open for Waitlist
        </div>

        <h1 class="hero-headline">
          Finish Work.<br />
          <span class="gradient-text">Get Paid. Instantly.</span>
        </h1>

        <p class="hero-desc">
          HubFinance connects your task board to your payment pipeline.
          Mark a task complete — your invoice is automatically generated and sent to your client.
          Built for solopreneurs operating globally.
        </p>

        <!-- Form -->
        <div v-if="!submitted" class="hero-form">
          <div class="input-row">
            <div class="input-wrap">
              <svg class="input-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4.5A1.5 1.5 0 013.5 3h9A1.5 1.5 0 0114 4.5v7a1.5 1.5 0 01-1.5 1.5h-9A1.5 1.5 0 012 11.5v-7z" stroke="currentColor" stroke-width="1.2"/>
                <path d="M2 5l6 4 6-4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
              </svg>
              <input
                v-model="email"
                type="email"
                placeholder="you@company.com"
                class="hero-input"
                @keyup.enter="handleSubmit"
                autocomplete="email"
              />
            </div>
            <button class="btn btn-primary btn-lg hero-cta" @click="handleSubmit">
              Join the Global Beta
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9.5 4.5L13 8l-3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
          <p v-if="error" class="hero-error">{{ error }}</p>
          <p class="hero-note">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <circle cx="6.5" cy="6.5" r="5.5" stroke="var(--green)" stroke-width="1.1"/>
              <path d="M4 6.5l2 2 3-3" stroke="var(--green)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Free during beta · No credit card required · Cancel anytime
          </p>
        </div>

        <!-- Success state -->
        <div v-else class="hero-success">
          <div class="success-icon">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <circle cx="11" cy="11" r="11" fill="var(--green)" opacity="0.15"/>
              <path d="M6.5 11l3 3 6-6" stroke="var(--green)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div>
            <p class="success-title">You're on the list!</p>
            <p class="success-sub">We'll reach out as soon as your spot is ready.</p>
          </div>
        </div>

        <!-- Social proof stats -->
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-val">1,200+</span>
            <span class="stat-label">Solopreneurs waiting</span>
          </div>
          <div class="stat-sep"></div>
          <div class="stat">
            <span class="stat-val">40+</span>
            <span class="stat-label">Countries represented</span>
          </div>
          <div class="stat-sep"></div>
          <div class="stat">
            <span class="stat-val">$0</span>
            <span class="stat-label">Cost during beta</span>
          </div>
        </div>
      </div>

      <!-- Right: Visual mockup -->
      <div class="hero-visual" aria-hidden="true">
        <div class="visual-glow"></div>

        <!-- Task card -->
        <div class="ui-card task-card">
          <div class="ui-card-header">
            <div class="ui-card-title">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="1" width="12" height="12" rx="2" stroke="var(--indigo-light)" stroke-width="1.2"/>
                <path d="M4 7l2 2 4-4" stroke="var(--indigo-light)" stroke-width="1.2" stroke-linecap="round"/>
              </svg>
              Tasks
            </div>
            <span class="chip chip-indigo">3 Active</span>
          </div>

          <div class="task-list">
            <!-- Completed task — triggers invoice -->
            <div class="task-item task-item--done">
              <div class="task-check task-check--done">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2.5 2.5L8 2.5" stroke="white" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="task-body">
                <p class="task-name">Brand Identity Design</p>
                <p class="task-meta">Acme Corp · 8.5h · $150/hr</p>
              </div>
              <div class="task-trigger-badge">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M5 1L6.2 3.8H9L6.5 5.6L7.4 8.5L5 6.8L2.6 8.5L3.5 5.6L1 3.8H3.8L5 1Z" fill="var(--amber)"/>
                </svg>
                Invoice →
              </div>
            </div>

            <div class="task-item">
              <div class="task-check"></div>
              <div class="task-body">
                <p class="task-name">UI/UX Prototype</p>
                <p class="task-meta">TechFlow Inc · ongoing</p>
              </div>
            </div>

            <div class="task-item">
              <div class="task-check"></div>
              <div class="task-body">
                <p class="task-name">SEO Audit Report</p>
                <p class="task-meta">Growthify · 3h est.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Animated connector -->
        <div class="flow-connector">
          <div class="flow-line-wrap">
            <div class="flow-line"></div>
            <div class="flow-particle"></div>
          </div>
          <div class="flow-bolt">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="10" fill="var(--indigo-subtle)"/>
              <path d="M10.5 3L6 11h4.5L9.5 17L14 9H9.5L10.5 3Z" fill="var(--indigo-light)"/>
            </svg>
          </div>
          <div class="flow-line-wrap">
            <div class="flow-line"></div>
            <div class="flow-particle" style="animation-delay: 0.5s"></div>
          </div>
        </div>

        <!-- Invoice card -->
        <div class="ui-card invoice-card">
          <div class="ui-card-header">
            <div class="ui-card-title generated-label">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1L7.2 3.8H10L7.5 5.6L8.4 8.5L6 6.8L3.6 8.5L4.5 5.6L2 3.8H4.8L6 1Z" fill="var(--amber)"/>
              </svg>
              Auto-Generated
            </div>
            <span class="chip chip-green">Ready</span>
          </div>

          <div class="invoice-number">INV #HF-0024</div>

          <div class="invoice-rows">
            <div class="invoice-row">
              <span class="inv-label">Client</span>
              <span class="inv-val">Acme Corp</span>
            </div>
            <div class="invoice-row">
              <span class="inv-label">Service</span>
              <span class="inv-val">Brand Identity</span>
            </div>
            <div class="invoice-row">
              <span class="inv-label">Due Date</span>
              <span class="inv-val">Jan 14, 2026</span>
            </div>
            <div class="invoice-divider"></div>
            <div class="invoice-row">
              <span class="inv-label">8.5h × $150</span>
              <span class="inv-calc">$1,275.00</span>
            </div>
          </div>

          <div class="invoice-total-row">
            <span class="inv-total-label">Total Due</span>
            <span class="inv-total-amount">$1,275.00</span>
          </div>

          <button class="invoice-send-btn">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M11.5 6.5L1.5 2L3.5 6.5L1.5 11L11.5 6.5Z" fill="currentColor"/>
            </svg>
            Send Invoice
          </button>
        </div>

        <!-- Floating status pill -->
        <div class="status-pill">
          <div class="status-dot"></div>
          Invoice sent in 0.3s
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding: 140px 0 100px;
  overflow: hidden;
}

/* ── Background ──────────────────────── */
.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  pointer-events: none;
}

.glow-center {
  width: 900px;
  height: 600px;
  top: -100px;
  left: 50%;
  transform: translateX(-50%);
  background: radial-gradient(ellipse, rgba(99, 102, 241, 0.18) 0%, transparent 70%);
}

.glow-left {
  width: 400px;
  height: 400px;
  top: 20%;
  left: -100px;
  background: radial-gradient(circle, rgba(34, 211, 238, 0.1) 0%, transparent 70%);
}

.glow-right {
  width: 350px;
  height: 350px;
  top: 40%;
  right: -80px;
  background: radial-gradient(circle, rgba(167, 139, 250, 0.1) 0%, transparent 70%);
}

.grid-lines {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.022) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.022) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 30%, black, transparent);
}

/* ── Layout ──────────────────────────── */
.hero-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;
}

/* ── Content ─────────────────────────── */
.hero-headline {
  font-size: clamp(40px, 6vw, 72px);
  line-height: 1.05;
  letter-spacing: -0.04em;
  margin-bottom: 20px;
  animation: fade-up 0.6s ease both;
}

.hero-desc {
  font-size: 17px;
  line-height: 1.75;
  color: var(--text-2);
  max-width: 480px;
  margin-bottom: 36px;
  animation: fade-up 0.6s 0.1s ease both;
}

/* ── Form ────────────────────────────── */
.hero-form {
  animation: fade-up 0.6s 0.2s ease both;
}

.input-row {
  display: flex;
  gap: 10px;
  margin-bottom: 12px;
}

.input-wrap {
  position: relative;
  flex: 1;
}

.input-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-3);
  pointer-events: none;
}

.hero-input {
  width: 100%;
  height: 50px;
  padding: 0 16px 0 40px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  color: var(--text);
  font-size: 14px;
  outline: none;
  transition: border-color var(--transition), box-shadow var(--transition);
}

.hero-input::placeholder { color: var(--text-3); }

.hero-input:focus {
  border-color: var(--indigo-border);
  box-shadow: 0 0 0 3px var(--indigo-subtle);
}

.hero-cta { height: 50px; flex-shrink: 0; }

.hero-error {
  font-size: 12.5px;
  color: var(--rose);
  margin-bottom: 8px;
}

.hero-note {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: var(--text-3);
}

/* ── Success ─────────────────────────── */
.hero-success {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 22px;
  background: var(--green-subtle);
  border: 1px solid var(--green-border);
  border-radius: var(--radius);
  animation: fade-up 0.4s ease both;
  margin-bottom: 24px;
}

.success-icon { flex-shrink: 0; }
.success-title { font-size: 15px; font-weight: 600; color: var(--green); margin-bottom: 2px; }
.success-sub { font-size: 13px; color: var(--text-2); }

/* ── Stats ───────────────────────────── */
.hero-stats {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 36px;
  animation: fade-up 0.6s 0.3s ease both;
}

.stat { display: flex; flex-direction: column; gap: 2px; }
.stat-val { font-size: 22px; font-weight: 700; color: var(--text); letter-spacing: -0.03em; }
.stat-label { font-size: 12px; color: var(--text-3); }
.stat-sep { width: 1px; height: 36px; background: var(--border-strong); flex-shrink: 0; }

/* ── Visual Mockup ───────────────────── */
.hero-visual {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0;
  animation: fade-up 0.7s 0.15s ease both;
}

.visual-glow {
  position: absolute;
  inset: -40px;
  background: radial-gradient(ellipse at 50% 50%, rgba(99, 102, 241, 0.12), transparent 70%);
  pointer-events: none;
  z-index: 0;
}

/* UI Cards */
.ui-card {
  position: relative;
  z-index: 1;
  background: var(--bg-card);
  border: 1px solid var(--border-strong);
  border-radius: 16px;
  padding: 18px;
  flex: 1;
  min-width: 0;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.5);
  animation: float 6s ease-in-out infinite;
}

.invoice-card {
  animation-delay: -3s;
}

.ui-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.ui-card-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-2);
  letter-spacing: 0.02em;
}

.generated-label {
  color: var(--amber);
}

/* Task list */
.task-list { display: flex; flex-direction: column; gap: 8px; }

.task-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 8px;
  border: 1px solid transparent;
  transition: background var(--transition);
}

.task-item--done {
  background: rgba(52, 211, 153, 0.04);
  border-color: rgba(52, 211, 153, 0.15);
}

.task-check {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  border: 1.5px solid var(--border-strong);
  flex-shrink: 0;
  margin-top: 1px;
}

.task-check--done {
  background: var(--green);
  border-color: var(--green);
  display: flex;
  align-items: center;
  justify-content: center;
}

.task-body { flex: 1; min-width: 0; }
.task-name { font-size: 12.5px; font-weight: 500; color: var(--text); margin-bottom: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.task-meta { font-size: 11px; color: var(--text-3); }

.task-trigger-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  font-weight: 600;
  color: var(--amber);
  flex-shrink: 0;
  letter-spacing: 0.02em;
  animation: glow-amber 2s ease-in-out infinite;
}

@keyframes glow-amber {
  0%, 100% { opacity: 0.7; }
  50% { opacity: 1; }
}

/* Flow connector */
.flow-connector {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 8px;
  gap: 4px;
  z-index: 2;
  flex-shrink: 0;
}

.flow-line-wrap {
  position: relative;
  width: 2px;
  height: 36px;
  overflow: visible;
}

.flow-line {
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, var(--indigo-border), transparent);
}

.flow-particle {
  position: absolute;
  top: -4px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--indigo-light);
  box-shadow: 0 0 6px var(--indigo-light);
  animation: flow-down 1.5s linear infinite;
}

@keyframes flow-down {
  from { top: -4px; opacity: 1; }
  to { top: 100%; opacity: 0; }
}

.flow-bolt {
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pulse-bolt 2s ease-in-out infinite;
}

@keyframes pulse-bolt {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 4px var(--indigo-glow)); }
  50% { transform: scale(1.12); filter: drop-shadow(0 0 10px var(--indigo-glow)); }
}

/* Invoice card details */
.invoice-number {
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 12px;
  letter-spacing: 0.05em;
}

.invoice-rows { display: flex; flex-direction: column; gap: 7px; margin-bottom: 12px; }

.invoice-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.inv-label { font-size: 11.5px; color: var(--text-3); }
.inv-val { font-size: 11.5px; color: var(--text-2); font-weight: 500; }
.inv-calc { font-size: 12px; color: var(--green); font-weight: 600; }

.invoice-divider {
  height: 1px;
  background: var(--border);
  margin: 4px 0;
}

.invoice-total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  background: rgba(52, 211, 153, 0.05);
  border: 1px solid var(--green-border);
  border-radius: 8px;
  margin-bottom: 12px;
}

.inv-total-label { font-size: 12px; font-weight: 600; color: var(--text-2); }
.inv-total-amount { font-size: 16px; font-weight: 700; color: var(--green); letter-spacing: -0.02em; }

.invoice-send-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 10px;
  background: var(--indigo);
  color: white;
  font-size: 12.5px;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all var(--transition);
  box-shadow: 0 2px 12px var(--indigo-glow);
}

.invoice-send-btn:hover {
  background: var(--indigo-light);
  box-shadow: 0 4px 20px var(--indigo-glow);
}

/* Status pill */
.status-pill {
  position: absolute;
  bottom: -20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 16px;
  background: var(--bg-card);
  border: 1px solid var(--green-border);
  border-radius: 100px;
  font-size: 12px;
  font-weight: 600;
  color: var(--green);
  white-space: nowrap;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  z-index: 3;
  animation: fade-up 0.8s 0.4s ease both;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--green);
  box-shadow: 0 0 8px var(--green);
  animation: pulse-dot 1.5s infinite;
}

/* Shared animations */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

@keyframes fade-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ── Responsive ──────────────────────── */
@media (max-width: 1024px) {
  .hero-inner {
    grid-template-columns: 1fr;
    gap: 72px;
    text-align: center;
  }

  .hero-content { display: flex; flex-direction: column; align-items: center; }
  .hero-desc { margin-left: auto; margin-right: auto; }
  .badge { margin-left: auto; margin-right: auto; }

  .hero-stats { justify-content: center; }
  .hero-note { justify-content: center; }
}

@media (max-width: 640px) {
  .hero { padding: 120px 0 80px; }

  .hero-headline { font-size: 38px; }

  .input-row { flex-direction: column; }
  .hero-cta { width: 100%; }

  .hero-visual { flex-direction: column; gap: 0; }

  .flow-connector {
    flex-direction: row;
    padding: 8px 0;
    width: auto;
  }

  .flow-line-wrap { width: 40px; height: 2px; }
  .flow-line {
    height: 100%;
    background: linear-gradient(90deg, var(--indigo-border), transparent);
  }
  .flow-particle {
    top: 50%;
    transform: translateY(-50%);
    animation: flow-right 1.5s linear infinite;
  }

  @keyframes flow-right {
    from { left: -4px; opacity: 1; }
    to { left: 100%; opacity: 0; }
  }

  .status-pill { bottom: -18px; font-size: 11px; }
}
</style>
