<script setup lang="ts">
import { useSiteCopy } from '../../copy'

const t = useSiteCopy()
</script>

<template>
  <section id="features" class="steps section">
    <div class="container">
      <div class="steps__head">
        <div>
          <span class="eyebrow">{{ t.steps.eyebrow }}</span>
          <h2 class="display display-lg steps__title">
            {{ t.steps.titleLine1 }}<br />{{ t.steps.titleLine2 }}
          </h2>
        </div>
        <p class="lead steps__lead">{{ t.steps.lead }}</p>
      </div>

      <ol class="steps__grid">
        <li v-for="(item, index) in t.steps.items" :key="item.title" class="step">
          <span class="step__index mono">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </li>
      </ol>

      <div class="settings">
        <div class="settings__copy">
          <h3>{{ t.steps.settingsTitle }}</h3>
          <p>{{ t.steps.settingsDesc }}</p>
        </div>

        <div class="settings__strictness">
          <div class="segmented" role="img" :aria-label="t.steps.settingsTitle">
            <span
              v-for="(level, index) in t.steps.strictness"
              :key="level"
              class="segmented__item"
              :class="{ 'is-active': index === 1 }"
            >
              {{ level }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.steps {
  border-top: 1px solid var(--line);
}

.steps__head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr);
  align-items: end;
  gap: 48px;
  padding-bottom: 56px;
}

.steps__title {
  margin-top: 20px;
}

.steps__lead {
  max-width: 420px;
  font-size: 15px;
  color: var(--muted);
}

.steps__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.step {
  padding: 34px 32px 30px;
  border: 1px solid var(--line);
  border-radius: var(--radius-l);
  background: var(--surface);
  transition: border-color 0.25s var(--ease), transform 0.25s var(--ease);
}

.step:hover {
  border-color: var(--ink);
  transform: translateY(-3px);
}

.step__index {
  display: inline-block;
  padding-bottom: 14px;
  color: var(--muted-soft);
}

.step h3 {
  font-family: var(--font-display);
  font-size: 23px;
  font-weight: 600;
}

.step p {
  margin-top: 12px;
  font-size: 14px;
  line-height: 1.85;
  color: var(--muted);
}

.settings {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 48px;
  margin-top: 20px;
  padding: 32px 34px;
  border: 1px solid var(--line);
  border-radius: var(--radius-l);
  background: var(--paper-soft);
}

.settings__copy h3 {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 600;
}

.settings__copy p {
  max-width: 560px;
  margin-top: 10px;
  font-size: 13.5px;
  line-height: 1.85;
  color: var(--muted);
}

.settings__strictness {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;
}

.segmented {
  display: inline-flex;
  padding: 4px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
}

.segmented__item {
  padding: 8px 18px;
  border-radius: 999px;
  font-size: 13px;
  color: var(--muted);
  white-space: nowrap;
}

.segmented__item.is-active {
  background: var(--accent);
  color: #fff;
}

@media (max-width: 900px) {
  .steps__head {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .steps__grid {
    grid-template-columns: 1fr;
  }

  .settings {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}
</style>
