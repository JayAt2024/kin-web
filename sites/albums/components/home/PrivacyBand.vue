<script setup lang="ts">
import { useSiteCopy } from '../../copy'

const t = useSiteCopy()
</script>

<template>
  <section id="privacy" class="privacy section">
    <div class="container">
      <div class="privacy__head">
        <span class="eyebrow">{{ t.privacy.eyebrow }}</span>
        <h2 class="display display-lg privacy__title">
          {{ t.privacy.titleLine1 }}<span v-if="t.privacy.titleLine2"><br />{{ t.privacy.titleLine2 }}</span>
        </h2>
        <p class="lead privacy__lead">{{ t.privacy.lead }}</p>
      </div>

      <ul class="privacy__points">
        <li v-for="(point, index) in t.privacy.points" :key="point.title">
          <span class="privacy__index mono">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3>{{ point.title }}</h3>
          <p>{{ point.desc }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.privacy {
  background: var(--dark);
  color: var(--on-dark);
}

.privacy__head {
  max-width: 720px;
}

.privacy .eyebrow {
  color: var(--on-dark-muted);
}

.privacy__title {
  margin-top: 24px;
}

.privacy__lead {
  margin-top: 24px;
  color: var(--on-dark-muted);
}

.privacy__points {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
  margin: 64px 0 0;
  padding: 0;
  list-style: none;
}

.privacy__points li {
  padding-top: 22px;
  border-top: 1px solid rgba(245, 243, 237, 0.16);
}

.privacy__index {
  display: block;
  color: var(--accent);
}

.privacy__points h3 {
  margin-top: 14px;
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 600;
}

.privacy__points p {
  margin-top: 10px;
  font-size: 13.5px;
  line-height: 1.85;
  color: var(--on-dark-muted);
}

@media (max-width: 900px) {
  .privacy__points {
    grid-template-columns: 1fr;
    gap: 24px;
    margin-top: 44px;
  }
}
</style>
