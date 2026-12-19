<script setup lang="ts">
import { useSiteCopy } from '../../copy'

const t = useSiteCopy()
</script>

<template>
  <section id="faq" class="faq section">
    <div class="container faq__inner">
      <div class="faq__head">
        <span class="eyebrow">{{ t.faq.eyebrow }}</span>
        <h2 class="display display-lg faq__title">{{ t.faq.title }}</h2>
      </div>

      <div class="faq__list">
        <details v-for="item in t.faq.items" :key="item.q" class="faq__item">
          <summary>
            <span>{{ item.q }}</span>
            <span class="faq__mark" aria-hidden="true" />
          </summary>
          <p>{{ item.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq {
  border-top: 1px solid var(--line);
}

.faq__inner {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 64px;
}

.faq__title {
  margin-top: 20px;
}

.faq__list {
  border-top: 1px solid var(--line);
}

.faq__item {
  border-bottom: 1px solid var(--line);
}

.faq__item summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 22px 0;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  list-style: none;
}

.faq__item summary::-webkit-details-marker {
  display: none;
}

.faq__mark {
  position: relative;
  flex-shrink: 0;
  width: 14px;
  height: 14px;
}

.faq__mark::before,
.faq__mark::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 12px;
  height: 1.5px;
  background: var(--ink);
  transform: translate(-50%, -50%);
  transition: transform 0.25s var(--ease), background-color 0.25s var(--ease);
}

.faq__mark::after {
  transform: translate(-50%, -50%) rotate(90deg);
}

.faq__item[open] .faq__mark::after {
  transform: translate(-50%, -50%) rotate(0deg);
}

.faq__item[open] .faq__mark::before {
  background: var(--accent);
}

.faq__item[open] .faq__mark::after {
  background: var(--accent);
}

.faq__item p {
  max-width: 620px;
  padding-bottom: 26px;
  font-size: 14px;
  line-height: 1.9;
  color: var(--muted);
}

@media (max-width: 900px) {
  .faq__inner {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>
