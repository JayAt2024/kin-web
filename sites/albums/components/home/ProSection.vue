<script setup lang="ts">
import { useSiteCopy } from '../../copy'

const t = useSiteCopy()
</script>

<template>
  <section id="pro" class="pro section">
    <div class="container">
      <div class="pro__panel">
        <div class="pro__copy">
          <span class="eyebrow">{{ t.pro.eyebrow }}</span>
          <h2 class="display display-lg pro__title">
            {{ t.pro.titleLine1 }}<br />{{ t.pro.titleLine2 }}
          </h2>
          <p class="pro__lead">{{ t.pro.lead }}</p>
          <p class="pro__note">{{ t.pro.note }}</p>
        </div>

        <ul class="pro__benefits">
          <li v-for="benefit in t.pro.benefits" :key="benefit">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M3 8.5 6.2 11.5 13 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>{{ benefit }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pro {
  background: var(--paper);
}

.pro__panel {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 64px;
  padding: 56px 56px 52px;
  border: 1px solid var(--line);
  border-radius: var(--radius-xl);
  background: var(--surface);
}

.pro__title {
  margin-top: 22px;
}

.pro__lead {
  max-width: 460px;
  margin-top: 20px;
  font-size: 15px;
  line-height: 1.85;
  color: var(--ink-2);
}

.pro__note {
  max-width: 460px;
  margin-top: 26px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
  font-size: 12.5px;
  line-height: 1.8;
  color: var(--muted);
}

.pro__benefits {
  display: flex;
  flex-direction: column;
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  align-self: center;
}

.pro__benefits li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 18px 0;
  border-bottom: 1px solid var(--line);
  font-size: 14.5px;
  color: var(--ink-2);
}

.pro__benefits li:first-child {
  border-top: 1px solid var(--line);
}

.pro__benefits svg {
  flex-shrink: 0;
  margin-top: 4px;
  color: var(--accent);
}

@media (max-width: 900px) {
  .pro__panel {
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 32px 26px 28px;
    border-radius: var(--radius-l);
  }
}
</style>
