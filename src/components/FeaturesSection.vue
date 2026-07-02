<script setup>
const features = [
  {
    accent: 'indigo',
    icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="2" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.3"/>
      <rect x="11" y="2" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.3"/>
      <rect x="2" y="11" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.3"/>
      <path d="M11 14.5h7M14.5 11v7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
    </svg>`,
    title: 'Smart Task Board',
    desc: 'Kanban-style task management with built-in time tracking. Assign rates per task, set deadlines, and track progress — all in one view.',
    tags: ['Kanban', 'Time Tracking', 'Rate Cards'],
  },
  {
    accent: 'cyan',
    icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2L12.5 7.5H18L13.5 11L15.5 17L10 13.5L4.5 17L6.5 11L2 7.5H7.5L10 2Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
    </svg>`,
    title: 'Auto-Invoice Engine',
    desc: 'The moment you mark a task complete, a fully formatted invoice is generated with all project details, hours, and totals pre-filled.',
    tags: ['Instant', 'Auto-Send', 'PDF Export'],
    highlight: true,
  },
  {
    accent: 'violet',
    icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.3"/>
      <path d="M2 10h16M10 2c-2 3-3.5 5.5-3.5 8S8 15 10 18M10 2c2 3 3.5 5.5 3.5 8S12 15 10 18" stroke="currentColor" stroke-width="1.2"/>
    </svg>`,
    title: 'Global Payments',
    desc: 'Accept payments in 135+ currencies with real-time conversion. Connect Stripe, PayPal, IBAN, or local payment rails — your client pays how they prefer.',
    tags: ['135+ Currencies', 'Stripe', 'IBAN'],
  },
  {
    accent: 'green',
    icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2a8 8 0 100 16A8 8 0 0010 2z" stroke="currentColor" stroke-width="1.3"/>
      <path d="M6.5 10l2.5 2.5 4.5-4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    title: 'Smart Reminders',
    desc: 'Automated payment follow-ups sent at the right intervals. Stop chasing clients manually — HubFinance handles the awkward part.',
    tags: ['Auto Follow-up', 'Custom Schedule', 'Tone Settings'],
  },
  {
    accent: 'amber',
    icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2L3 6.5v7L10 18l7-4.5v-7L10 2z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M10 2v16M3 6.5l7 4.5 7-4.5" stroke="currentColor" stroke-width="1.2"/>
    </svg>`,
    title: 'Client Portal',
    desc: 'Share a branded client portal where clients can view project progress, approve deliverables, and pay invoices — without email back-and-forth.',
    tags: ['Branded', 'Approvals', 'Self-Serve'],
  },
  {
    accent: 'indigo',
    icon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" stroke-width="1.3"/>
      <path d="M2 8h16" stroke="currentColor" stroke-width="1.2"/>
      <path d="M6 12h3M6 14.5h5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
      <circle cx="14.5" cy="13" r="1.5" stroke="currentColor" stroke-width="1.2"/>
    </svg>`,
    title: 'Revenue Analytics',
    desc: 'Live dashboards showing earnings, hourly rates, client value, and payment timelines. Know exactly where your business stands, always.',
    tags: ['Live Data', 'Forecasting', 'Tax Export'],
  },
]

const accentColors = {
  indigo: { color: 'var(--indigo-light)', bg: 'var(--indigo-subtle)', border: 'var(--indigo-border)' },
  cyan: { color: 'var(--cyan)', bg: 'var(--cyan-subtle)', border: 'rgba(34,211,238,0.28)' },
  violet: { color: 'var(--violet)', bg: 'var(--violet-subtle)', border: 'rgba(167,139,250,0.28)' },
  green: { color: 'var(--green)', bg: 'var(--green-subtle)', border: 'var(--green-border)' },
  amber: { color: 'var(--amber)', bg: 'var(--amber-subtle)', border: 'rgba(251,191,36,0.28)' },
}
</script>

<template>
  <section id="features" class="features-section">
    <div class="container">
      <!-- Header -->
      <div class="features-header">
        <div class="section-eyebrow">Features</div>
        <h2 class="section-title">
          Everything a solopreneur needs.<br />
          <span class="gradient-text">Nothing they don't.</span>
        </h2>
        <p class="section-desc">
          HubFinance bundles the essential tools of a freelance business into
          a single, beautifully designed workspace. No integrations required.
        </p>
      </div>

      <!-- Feature grid -->
      <div class="features-grid">
        <div
          v-for="(f, i) in features"
          :key="f.title"
          :class="['feature-card', { 'feature-card--highlight': f.highlight }]"
          :style="f.highlight ? { borderColor: 'var(--indigo-border)', boxShadow: `0 0 48px var(--indigo-glow)` } : {}"
        >
          <!-- Highlight badge -->
          <div v-if="f.highlight" class="highlight-ribbon">Core Feature</div>

          <!-- Icon -->
          <div
            class="feature-icon"
            :style="{
              color: accentColors[f.accent].color,
              background: accentColors[f.accent].bg,
              borderColor: accentColors[f.accent].border,
            }"
            v-html="f.icon"
          ></div>

          <h3 class="feature-title">{{ f.title }}</h3>
          <p class="feature-desc">{{ f.desc }}</p>

          <!-- Tags -->
          <div class="feature-tags">
            <span
              v-for="tag in f.tags"
              :key="tag"
              class="feature-tag"
              :style="{
                color: accentColors[f.accent].color,
                background: accentColors[f.accent].bg,
                borderColor: accentColors[f.accent].border,
              }"
            >{{ tag }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.features-section {
  padding: 120px 0;
  position: relative;
}

.features-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border-strong), transparent);
}

/* Header */
.features-header {
  max-width: 640px;
  margin-bottom: 60px;
}

/* Grid */
.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

/* Cards */
.feature-card {
  position: relative;
  padding: 28px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  transition: all 0.22s ease;
  overflow: hidden;
}

.feature-card::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(135deg, rgba(255,255,255,0.015) 0%, transparent 60%);
  pointer-events: none;
}

.feature-card:hover {
  border-color: var(--border-strong);
  background: var(--bg-card-hover);
  transform: translateY(-3px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
}

.feature-card--highlight {
  background: linear-gradient(135deg, var(--bg-card) 0%, rgba(99, 102, 241, 0.04) 100%);
}

/* Highlight ribbon */
.highlight-ribbon {
  position: absolute;
  top: 18px;
  right: -24px;
  transform: rotate(45deg);
  padding: 4px 32px;
  background: var(--indigo);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: white;
}

/* Icon */
.feature-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  border: 1px solid;
  margin-bottom: 20px;
  transition: transform 0.2s;
}

.feature-card:hover .feature-icon {
  transform: scale(1.08);
}

/* Text */
.feature-title {
  font-size: 16.5px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 10px;
  letter-spacing: -0.02em;
}

.feature-desc {
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--text-2);
  margin-bottom: 18px;
}

/* Tags */
.feature-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.feature-tag {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 100px;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.03em;
  border: 1px solid;
}

/* Responsive */
@media (max-width: 1024px) {
  .features-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .features-section { padding: 80px 0; }
  .features-grid { grid-template-columns: 1fr; }
  .feature-card { padding: 22px; }
}
</style>
