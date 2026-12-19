<script setup lang="ts">
import { computed } from 'vue'
import SiteCard from '../components/SiteCard.vue'
import { SITES } from '../../registry'
import { locale, toggleLocale, useCopy } from '@/i18n'
import type { Copy } from '../copy'

const t = useCopy<Copy>()

// 卡片内容按当前语言取值
const cards = computed(() =>
  SITES.map((site) => ({
    site,
    brand: site.brand[locale.value],
    summary: site.summary[locale.value],
  })),
)

function scrollToSites() {
  document.getElementById('sites')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div class="page">
    <header class="header">
      <div class="container header__inner">
        <a class="brand" href="/" :aria-label="t.nav.ariaHome">
          <span class="brand__mark" aria-hidden="true">J</span>
          <span class="brand__name">{{ t.nav.brand }}</span>
        </a>

        <nav class="header__nav" :aria-label="t.nav.ariaNav">
          <button type="button" class="header__link" @click="scrollToSites">{{ t.nav.sites }}</button>
          <a class="header__link" href="#about">{{ t.nav.about }}</a>
          <button type="button" class="btn btn--ghost header__lang" @click="toggleLocale">
            {{ t.nav.langLabel }}
          </button>
        </nav>
      </div>
    </header>

    <main>
      <section class="hero">
        <div class="container hero__inner">
          <span class="eyebrow rise">{{ t.hero.eyebrow }}</span>
          <h1 class="display display-xl hero__title rise" style="animation-delay: 60ms">
            {{ t.hero.titleLine1 }}<br />{{ t.hero.titleLine2 }}
          </h1>
          <p class="lead hero__lead rise" style="animation-delay: 120ms">{{ t.hero.lead }}</p>
          <div class="hero__actions rise" style="animation-delay: 180ms">
            <button type="button" class="btn btn--primary" @click="scrollToSites">
              {{ t.hero.scrollCta }}
            </button>
          </div>
          <ul class="hero__facts rise" style="animation-delay: 240ms">
            <li v-for="fact in t.hero.facts" :key="fact">{{ fact }}</li>
          </ul>
        </div>
      </section>

      <section id="sites" class="section sites">
        <div class="container">
          <div class="sites__head">
            <div>
              <span class="eyebrow">{{ t.list.eyebrow }}</span>
              <h2 class="display display-lg sites__title">{{ t.list.title }}</h2>
            </div>
            <span class="mono">{{ cards.length }} {{ t.list.count }}</span>
          </div>

          <div class="sites__grid">
            <SiteCard
              v-for="card in cards"
              :key="card.site.id"
              :site="card.site"
              :brand="card.brand"
              :summary="card.summary"
              :status-label="card.site.status === 'live' ? t.list.live : t.list.soon"
              :action-label="card.site.status === 'live' ? t.list.visit : t.list.soonHint"
              :available="card.site.status === 'live'"
            />
          </div>
        </div>
      </section>

      <section id="about" class="section about">
        <div class="container about__grid">
          <span class="eyebrow">{{ t.about.eyebrow }}</span>
          <div>
            <h2 class="display display-lg">{{ t.about.title }}</h2>
            <p class="lead about__body">{{ t.about.body }}</p>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="container footer__inner">
        <span class="mono">© {{ new Date().getFullYear() }} {{ t.nav.brand }} · {{ t.footer.copyright }}</span>
        <span class="mono">{{ t.footer.made }}</span>
      </div>
      <div class="container">
        <p class="footer__note">{{ t.footer.note }}</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.page {
  overflow-x: clip;
}

.header {
  position: sticky;
  top: 0;
  z-index: 40;
  padding-top: env(safe-area-inset-top);
  background: rgba(247, 245, 239, 0.86);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  height: 76px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.brand__mark {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: var(--ink);
  color: var(--on-dark);
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
}

.brand__name {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 600;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header__link {
  padding: 8px 14px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  font-size: 14px;
  color: var(--ink-2);
  cursor: pointer;
  transition: background-color 0.2s var(--ease), color 0.2s var(--ease);
}

.header__link:hover {
  background: var(--surface);
  color: var(--ink);
}

.header__lang {
  height: 36px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
}

.hero {
  padding-block: 96px 88px;
  background:
    radial-gradient(760px 420px at 82% 12%, rgba(238, 90, 82, 0.09), transparent 68%),
    radial-gradient(560px 380px at 8% 92%, rgba(61, 143, 112, 0.08), transparent 70%),
    var(--paper);
}

.hero__inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.hero__title {
  margin-top: 26px;
}

.hero__lead {
  max-width: 560px;
  margin-top: 26px;
}

.hero__actions {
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

.sites {
  border-top: 1px solid var(--line);
}

.sites__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 40px;
}

.sites__title {
  margin-top: 18px;
}

.sites__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.about {
  border-top: 1px solid var(--line);
  background: var(--paper-soft);
}

.about__grid {
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 40px;
}

.about__body {
  max-width: 560px;
  margin-top: 22px;
  color: var(--muted);
}

.footer {
  padding-block: 40px 48px;
  border-top: 1px solid var(--line);
}

.footer__inner {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.footer__note {
  margin-top: 14px;
  font-size: 12px;
  color: var(--muted-soft);
}

@media (max-width: 900px) {
  .hero {
    padding-block: 64px 56px;
  }

  .sites__grid {
    grid-template-columns: 1fr;
  }

  .about__grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .footer__inner {
    flex-direction: column;
  }
}
</style>
