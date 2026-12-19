<script setup lang="ts">
import type { SiteMeta } from '../../registry'

// 纯展示卡片：品牌名、简介由首页按当前语言传入
defineProps<{
  site: SiteMeta
  brand: string
  summary: string
  statusLabel: string
  actionLabel: string
  available: boolean
}>()
</script>

<template>
  <component
    :is="available ? 'a' : 'div'"
    class="card"
    :class="{ 'card--soon': !available }"
    :href="available ? site.origin : undefined"
  >
    <div class="card__top">
      <span class="card__brand">{{ brand }}</span>
      <span class="card__status" :class="available ? 'is-live' : 'is-soon'">{{ statusLabel }}</span>
    </div>

    <p class="card__summary">{{ summary }}</p>

    <div class="card__foot">
      <span class="card__host">{{ site.host }}</span>
      <span class="card__action">{{ actionLabel }} →</span>
    </div>
  </component>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 30px 30px 26px;
  border: 1px solid var(--line);
  border-radius: var(--radius-l);
  background: var(--surface);
  transition: border-color 0.25s var(--ease), transform 0.25s var(--ease),
    box-shadow 0.25s var(--ease);
}

a.card:hover {
  border-color: var(--ink);
  transform: translateY(-3px);
  box-shadow: 0 24px 48px rgba(21, 26, 36, 0.08);
}

.card--soon {
  background: var(--paper-soft);
  border-style: dashed;
}

.card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.card__brand {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 600;
}

.card__status {
  padding: 4px 10px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.card__status.is-live {
  background: var(--moss-soft);
  color: var(--moss);
}

.card__status.is-soon {
  background: var(--paper);
  color: var(--muted);
  box-shadow: inset 0 0 0 1px var(--line);
}

.card__summary {
  font-size: 14px;
  line-height: 1.8;
  color: var(--muted);
}

.card__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: auto;
  padding-top: 18px;
  border-top: 1px solid var(--line);
}

.card__host {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.04em;
  color: var(--muted-soft);
}

.card__action {
  font-size: 13px;
  color: var(--ink);
  transition: color 0.2s var(--ease), transform 0.2s var(--ease);
}

a.card:hover .card__action {
  color: var(--accent);
  transform: translateX(3px);
}

@media (max-width: 600px) {
  .card {
    padding: 24px 22px 20px;
  }
}
</style>
