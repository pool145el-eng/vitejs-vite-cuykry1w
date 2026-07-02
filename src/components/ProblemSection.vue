<script setup>
const pains = [
  {
    icon: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="11" r="9" stroke="#fb7185" stroke-width="1.4"/>
      <path d="M11 7v5l3 2" stroke="#fb7185" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`,
    color: 'rose',
    title: 'Invoicing Takes Hours',
    desc: 'Switching between spreadsheets, invoicing apps, and email PDFs wastes 3–6 hours per invoice — time you should spend doing actual work.',
    stat: '4h avg',
    statLabel: 'lost per invoice',
  },
  {
    icon: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M4 11h14M4 7h10M4 15h7" stroke="#fbbf24" stroke-width="1.4" stroke-linecap="round"/>
      <circle cx="17" cy="15" r="3.5" fill="#fbbf24" opacity="0.15" stroke="#fbbf24" stroke-width="1.2"/>
      <path d="M17 13.5v1.5l1 1" stroke="#fbbf24" stroke-width="1.2" stroke-linecap="round"/>
    </svg>`,
    color: 'amber',
    title: 'Payments Get Delayed',
    desc: 'Invoices sit unsent while you focus on the next project. Late billing means late payment — sometimes by weeks. Cash flow suffers.',
    stat: '12 days',
    statLabel: 'avg payment delay',
  },
  {
    icon: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="11" r="9" stroke="#8b8b9a" stroke-width="1.4"/>
      <path d="M2 11h18M11 2c-2.5 3-4 5.5-4 9s1.5 6 4 9M11 2c2.5 3 4 5.5 4 9s-1.5 6-4 9" stroke="#8b8b9a" stroke-width="1.2"/>
    </svg>`,
    color: 'gray',
    title: 'Global Work Is Complex',
    desc: 'Multiple currencies, time zones, payment platforms, and local tax rules make managing international clients a constant headache.',
    stat: '5+',
    statLabel: 'tools juggled daily',
  },
]

const solution = {
  label: 'The Fix',
  title: 'One Platform. Zero Billing Friction.',
  desc: 'HubFinance collapses your entire freelance operation into a single, automated workspace — from task to payment in seconds.',
}
</script>

<template>
  <section id="problem" class="problem-section">
    <div class="container">
      <!-- Section header -->
      <div class="section-header">
        <div class="section-eyebrow">The Problem</div>
        <h2 class="section-title">The Freelance Finance Gap</h2>
        <p class="section-desc">
          You're exceptional at your craft. But the <em>business</em> of freelancing —
          billing, follow-ups, multi-currency chaos — drains your time and kills your momentum.
        </p>
      </div>

      <!-- Pain cards -->
      <div class="pain-grid">
        <div
          v-for="pain in pains"
          :key="pain.title"
          :class="['pain-card', `pain-card--${pain.color}`]"
        >
          <div class="pain-icon-wrap" v-html="pain.icon"></div>
          <div class="pain-stat-row">
            <span class="pain-stat-val">{{ pain.stat }}</span>
            <span class="pain-stat-label">{{ pain.statLabel }}</span>
          </div>
          <h3 class="pain-title">{{ pain.title }}</h3>
          <p class="pain-desc">{{ pain.desc }}</p>
        </div>
      </div>

      <!-- Bridge to solution -->
      <div class="solution-bridge">
        <div class="bridge-connector">
          <div class="bridge-line"></div>
          <div class="bridge-badge">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1L9.5 5.5H14L10.5 8L12 12.5L8 10L4 12.5L5.5 8L2 5.5H6.5L8 1Z" fill="var(--indigo-light)"/>
            </svg>
            The HubFinance Way
          </div>
          <div class="bridge-line"></div>
        </div>

        <div class="solution-card">
          <div class="section-eyebrow" style="justify-content: center; margin-bottom: 10px;">{{ solution.label }}</div>
          <h2 class="section-title" style="text-align: center; font-size: clamp(24px, 3.5vw, 40px);">
            {{ solution.title }}
          </h2>
          <p class="section-desc" style="text-align: center; margin: 0 auto;">
            {{ solution.desc }}
          </p>

          <div class="solution-points">
            <div class="sol-point">
              <div class="sol-check">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 6l2.5 2.5L9.5 3.5" stroke="var(--green)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span>Invoice auto-generated the moment a task is marked done</span>
            </div>
            <div class="sol-point">
              <div class="sol-check">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 6l2.5 2.5L9.5 3.5" stroke="var(--green)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span>Multi-currency support with auto-conversion for global clients</span>
            </div>
            <div class="sol-point">
              <div class="sol-check">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 6l2.5 2.5L9.5 3.5" stroke="var(--green)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span>Smart payment reminders sent automatically until paid</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.problem-section {
  padding: 120px 0;
  position: relative;
}

/* Header */
.section-header {
  text-align: center;
  max-width: 600px;
  margin: 0 auto 64px;
}

.section-header .section-eyebrow {
  justify-content: center;
}

.section-header .section-eyebrow::before {
  display: none;
}

.section-desc {
  margin: 0 auto;
}

.section-desc em {
  color: var(--text);
  font-style: normal;
  font-weight: 500;
}

/* Pain grid */
.pain-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 72px;
}

.pain-card {
  position: relative;
  padding: 28px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  transition: all var(--transition);
  overflow: hidden;
}

.pain-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  opacity: 0;
  transition: opacity 0.3s;
}

.pain-card--rose::before { background: radial-gradient(ellipse at top left, rgba(251, 113, 133, 0.08), transparent 60%); }
.pain-card--amber::before { background: radial-gradient(ellipse at top left, rgba(251, 191, 36, 0.08), transparent 60%); }
.pain-card--gray::before { background: radial-gradient(ellipse at top left, rgba(255, 255, 255, 0.04), transparent 60%); }

.pain-card:hover::before { opacity: 1; }
.pain-card:hover { border-color: var(--border-strong); }

.pain-icon-wrap {
  display: inline-flex;
  padding: 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border);
  margin-bottom: 16px;
}

.pain-stat-row {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 10px;
}

.pain-stat-val {
  font-size: 28px;
  font-weight: 700;
  color: var(--text);
  letter-spacing: -0.04em;
  line-height: 1;
}

.pain-card--rose .pain-stat-val { color: #fb7185; }
.pain-card--amber .pain-stat-val { color: #fbbf24; }

.pain-stat-label {
  font-size: 12px;
  color: var(--text-3);
  font-weight: 500;
}

.pain-title {
  font-size: 17px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 10px;
  letter-spacing: -0.02em;
}

.pain-desc {
  font-size: 14px;
  line-height: 1.7;
  color: var(--text-2);
}

/* Bridge to solution */
.bridge-connector {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 40px;
}

.bridge-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border-strong), transparent);
}

.bridge-badge {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 16px;
  background: var(--indigo-subtle);
  border: 1px solid var(--indigo-border);
  border-radius: 100px;
  font-size: 12px;
  font-weight: 600;
  color: var(--indigo-light);
  white-space: nowrap;
  letter-spacing: 0.02em;
}

/* Solution card */
.solution-card {
  max-width: 680px;
  margin: 0 auto;
  padding: 48px;
  background: var(--bg-card);
  border: 1px solid var(--indigo-border);
  border-radius: var(--radius-lg);
  box-shadow: 0 0 60px var(--indigo-glow);
  position: relative;
  overflow: hidden;
}

.solution-card::before {
  content: '';
  position: absolute;
  top: -80px;
  left: 50%;
  transform: translateX(-50%);
  width: 400px;
  height: 200px;
  background: radial-gradient(ellipse, var(--indigo-glow) 0%, transparent 70%);
  pointer-events: none;
}

.solution-points {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 28px;
  text-align: left;
}

.sol-point {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 14px;
  color: var(--text-2);
  line-height: 1.6;
}

.sol-check {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  border-radius: 6px;
  background: var(--green-subtle);
  border: 1px solid var(--green-border);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 1px;
}

/* Responsive */
@media (max-width: 900px) {
  .pain-grid { grid-template-columns: 1fr; max-width: 480px; margin-left: auto; margin-right: auto; }
}

@media (max-width: 640px) {
  .problem-section { padding: 80px 0; }
  .solution-card { padding: 32px 24px; }
}
</style>
