<script setup>
const steps = [
  {
    num: '01',
    accent: 'indigo',
    title: 'Create Your Task',
    desc: 'Add a task with a client name, description, hourly rate or fixed price. HubFinance stores everything for billing.',
    detail: 'Supports hourly, fixed, and milestone-based pricing.',
    icon: `<svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="4" y="4" width="20" height="20" rx="4" stroke="currentColor" stroke-width="1.5"/>
      <path d="M10 14h8M14 10v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    num: '02',
    accent: 'cyan',
    title: 'Work & Track Time',
    desc: 'Use the built-in timer or log hours manually. The system tracks everything against the task\'s rate automatically.',
    detail: 'Idle detection, Pomodoro mode, and multi-task sessions.',
    icon: `<svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="10" stroke="currentColor" stroke-width="1.5"/>
      <path d="M14 9v5l3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M14 4v2M24 14h-2M14 24v-2M4 14h2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
    </svg>`,
  },
  {
    num: '03',
    accent: 'amber',
    title: 'Mark Task Complete',
    desc: 'Click "Done" on the task. This single action triggers the entire invoice generation pipeline automatically.',
    detail: 'The automation happens in under 1 second.',
    icon: `<svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="10" stroke="currentColor" stroke-width="1.5"/>
      <path d="M9 14l3.5 3.5 6.5-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    num: '04',
    accent: 'violet',
    title: 'Invoice Is Auto-Sent',
    desc: 'A professional, branded invoice is generated and emailed to your client instantly — with a secure payment link attached.',
    detail: 'Your logo, terms, and payment details included.',
    icon: `<svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path d="M24 14L4 5l4.5 9L4 23l20-9z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M8.5 14H24" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    num: '05',
    accent: 'green',
    title: 'Get Paid Globally',
    desc: 'Your client clicks the payment link and pays via card, bank transfer, or local method. Funds land in your account.',
    detail: 'Supports 135+ currencies and 50+ countries.',
    icon: `<svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="4" y="8" width="20" height="14" rx="3" stroke="currentColor" stroke-width="1.5"/>
      <path d="M4 12h20" stroke="currentColor" stroke-width="1.3"/>
      <circle cx="9" cy="17" r="1.5" fill="currentColor"/>
      <path d="M13 17h6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
    </svg>`,
  },
]

const accentMap = {
  indigo: 'var(--indigo-light)',
  cyan: 'var(--cyan)',
  amber: 'var(--amber)',
  violet: 'var(--violet)',
  green: 'var(--green)',
}

const accentGlowMap = {
  indigo: 'var(--indigo-glow)',
  cyan: 'var(--cyan-glow)',
  amber: 'rgba(251,191,36,0.15)',
  violet: 'rgba(167,139,250,0.15)',
  green: 'var(--green-glow)',
}

const accentSubtleMap = {
  indigo: 'var(--indigo-subtle)',
  cyan: 'var(--cyan-subtle)',
  amber: 'var(--amber-subtle)',
  violet: 'var(--violet-subtle)',
  green: 'var(--green-subtle)',
}
</script>

<template>
  <section id="how-it-works" class="hiw-section">
    <!-- Ambient glow -->
    <div class="hiw-glow" aria-hidden="true"></div>

    <div class="container">
      <!-- Header -->
      <div class="hiw-header">
        <div class="section-eyebrow">How it Works</div>
        <h2 class="section-title">
          From task to payment<br />
          <span class="gradient-text">in under a minute.</span>
        </h2>
        <p class="section-desc">
          Five simple steps. One seamless automation. HubFinance handles the billing
          so you can focus on the work that actually pays.
        </p>
      </div>

      <!-- Step flow -->
      <div class="steps-container">
        <div
          v-for="(step, i) in steps"
          :key="step.num"
          class="step-wrap"
        >
          <div class="step-card">
            <!-- Step number -->
            <div class="step-num">{{ step.num }}</div>

            <!-- Icon -->
            <div
              class="step-icon"
              :style="{
                color: accentMap[step.accent],
                background: accentSubtleMap[step.accent],
                boxShadow: `0 0 20px ${accentGlowMap[step.accent]}`,
              }"
              v-html="step.icon"
            ></div>

            <!-- Content -->
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-desc">{{ step.desc }}</p>

            <!-- Detail pill -->
            <div class="step-detail" :style="{ color: accentMap[step.accent] }">
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <circle cx="5.5" cy="5.5" r="4.5" stroke="currentColor" stroke-width="1"/>
                <path d="M5.5 4v2.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
                <circle cx="5.5" cy="7.5" r="0.5" fill="currentColor"/>
              </svg>
              {{ step.detail }}
            </div>
          </div>

          <!-- Connector arrow (not after last) -->
          <div v-if="i < steps.length - 1" class="step-connector" aria-hidden="true">
            <div class="connector-line"></div>
            <svg class="connector-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4.5L13 8l-4 3.5" stroke="var(--border-bright)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Time CTA -->
      <div class="hiw-footer">
        <div class="time-badge">
          <div class="time-icon">⚡</div>
          <div>
            <p class="time-val">0.3 seconds</p>
            <p class="time-label">Average invoice generation time</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hiw-section {
  padding: 120px 0;
  position: relative;
  overflow: hidden;
}

.hiw-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 800px;
  height: 500px;
  background: radial-gradient(ellipse, rgba(99, 102, 241, 0.08) 0%, transparent 70%);
  pointer-events: none;
}

/* Separator */
.hiw-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border-strong), transparent);
}

/* Header */
.hiw-header {
  max-width: 600px;
  margin-bottom: 64px;
}

/* Steps */
.steps-container {
  display: flex;
  align-items: flex-start;
  gap: 0;
  overflow-x: auto;
  padding-bottom: 8px;
  /* Scrollbar hide */
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.steps-container::-webkit-scrollbar { display: none; }

.step-wrap {
  display: flex;
  align-items: flex-start;
  gap: 0;
  flex: 1;
  min-width: 200px;
}

.step-card {
  flex: 1;
  padding: 24px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  transition: all 0.22s ease;
  cursor: default;
}

.step-card:hover {
  border-color: var(--border-strong);
  background: var(--bg-card-hover);
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
}

/* Step number */
.step-num {
  font-family: var(--mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--text-3);
  margin-bottom: 16px;
}

/* Icon */
.step-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 14px;
  margin-bottom: 18px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  transition: transform 0.2s, box-shadow 0.2s;
}

.step-card:hover .step-icon {
  transform: scale(1.06);
}

/* Text */
.step-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 8px;
  letter-spacing: -0.02em;
}

.step-desc {
  font-size: 13px;
  line-height: 1.65;
  color: var(--text-2);
  margin-bottom: 14px;
}

.step-detail {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1.4;
  opacity: 0.85;
}

/* Connector */
.step-connector {
  display: flex;
  align-items: center;
  padding: 0 4px;
  margin-top: 70px;
  flex-shrink: 0;
}

.connector-line {
  width: 10px;
  height: 1px;
  background: var(--border-strong);
}

.connector-arrow {
  flex-shrink: 0;
}

/* Footer */
.hiw-footer {
  display: flex;
  justify-content: center;
  margin-top: 56px;
}

.time-badge {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 28px;
  background: var(--bg-card);
  border: 1px solid var(--indigo-border);
  border-radius: var(--radius-lg);
  box-shadow: 0 0 32px var(--indigo-glow);
}

.time-icon {
  font-size: 28px;
  line-height: 1;
}

.time-val {
  font-size: 20px;
  font-weight: 700;
  color: var(--text);
  letter-spacing: -0.03em;
  margin-bottom: 2px;
}

.time-label {
  font-size: 12.5px;
  color: var(--text-3);
}

/* Responsive */
@media (max-width: 1024px) {
  .steps-container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
    overflow-x: visible;
  }

  .step-wrap { min-width: 0; }
  .step-connector { display: none; }
}

@media (max-width: 640px) {
  .hiw-section { padding: 80px 0; }
  .steps-container { grid-template-columns: 1fr; }
}
</style>
