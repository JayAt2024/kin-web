<script setup lang="ts">
import { computed } from 'vue'
import PosterShot from '../PosterShot.vue'
import { locale } from '@/i18n'
import { useSiteCopy } from '../../copy'
import overviewZh from '../../assets/screenshots/zh-01-overview.png'
import overviewEn from '../../assets/screenshots/en-01-overview.png'

const t = useSiteCopy()

// 首屏用相册概况页截图
const poster = computed(() => (locale.value === 'zh' ? overviewZh : overviewEn))

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section class="hero">
    <div class="container hero__inner">
      <div class="hero__copy">
        <span class="eyebrow rise">{{ t.hero.eyebrow }}</span>
        <h1 class="display display-xl hero__title rise" style="animation-delay: 60ms">
          {{ t.hero.titleLine1 }}<br />{{ t.hero.titleLine2 }}
        </h1>
        <p class="lead hero__lead rise" style="animation-delay: 120ms">{{ t.hero.lead }}</p>

        <div class="hero__actions rise" style="animation-delay: 180ms">
          <button type="button" class="btn btn--primary" @click="scrollTo('features')">
            {{ t.hero.primaryCta }}
          </button>
          <button type="button" class="btn btn--outline" @click="scrollTo('privacy')">
            {{ t.hero.secondaryCta }}
          </button>
        </div>

        <ul class="hero__facts rise" style="animation-delay: 240ms">
          <li v-for="fact in t.hero.facts" :key="fact">{{ fact }}</li>
        </ul>
      </div>

      <div class="hero__visual rise" style="animation-delay: 160ms">
        <div class="hero__poster">
          <PosterShot :src="poster" :alt="t.showcase.screens[0].title" />
        </div>
        <span class="hero__badge mono">{{ t.hero.badge }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-block: 72px 96px;
  background:
    radial-gradient(720px 420px at 78% 14%, rgba(238, 90, 82, 0.12), transparent 66%),
    radial-gradient(560px 380px at 6% 88%, rgba(61, 143, 112, 0.07), transparent 70%),
    var(--paper);
}

.hero__inner {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  align-items: center;
  gap: 64px;
}

.hero__title {
  margin-top: 26px;
}

.hero__lead {
  max-width: 520px;
  margin-top: 26px;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 36px;
}

.hero__facts {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 22px;
  margin: 34px 0 0;
  padding: 0;
  list-style: none;
}

.hero__facts li {
  position: relative;
  padding-left: 18px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--muted);
}

.hero__facts li::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--moss);
  transform: translateY(-50%);
}

.hero__visual {
  position: relative;
  display: flex;
  justify-content: center;
}

.hero__poster {
  width: min(340px, 100%);
  transform: rotate(-2deg);
  border-radius: var(--radius-l);
  box-shadow: 0 40px 80px rgba(21, 26, 36, 0.14);
  transition: transform 0.5s var(--ease);
}

.hero__poster:hover {
  transform: rotate(0deg) translateY(-4px);
}

.hero__badge {
  position: absolute;
  right: max(0px, calc(50% - 250px));
  bottom: 34px;
  padding: 8px 14px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  box-shadow: 0 14px 30px rgba(21, 26, 36, 0.1);
  font-size: 11px;
  color: var(--ink-2);
  white-space: nowrap;
}

@media (max-width: 960px) {
  .hero {
    padding-block: 40px 72px;
  }

  .hero__inner {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .hero__visual {
    order: -1;
  }

  .hero__poster {
    width: min(280px, 78%);
  }

  .hero__badge {
    right: auto;
    left: 50%;
    bottom: 12px;
    transform: translateX(40px);
  }
}
</style>
