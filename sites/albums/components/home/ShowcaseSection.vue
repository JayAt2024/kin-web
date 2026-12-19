<script setup lang="ts">
import { computed, ref } from 'vue'
import PosterShot from '../PosterShot.vue'
import Lightbox from '@/components/site/Lightbox.vue'
import { locale } from '@/i18n'
import { useSiteCopy } from '../../copy'
import overviewZh from '../../assets/screenshots/zh-01-overview.png'
import importantZh from '../../assets/screenshots/zh-02-important.png'
import duplicatesZh from '../../assets/screenshots/zh-03-duplicates.png'
import recognitionZh from '../../assets/screenshots/zh-04-recognition.png'
import trashZh from '../../assets/screenshots/zh-05-trash.png'
import overviewEn from '../../assets/screenshots/en-01-overview.png'
import importantEn from '../../assets/screenshots/en-02-important.png'
import duplicatesEn from '../../assets/screenshots/en-03-duplicates.png'
import recognitionEn from '../../assets/screenshots/en-04-recognition.png'
import trashEn from '../../assets/screenshots/en-05-trash.png'

const t = useSiteCopy()

// 五个展示位对应 概况 / 标记 / 查重 / 识别 / 垃圾桶，截图按当前语言选用
const shotSets = {
  zh: [overviewZh, importantZh, duplicatesZh, recognitionZh, trashZh],
  en: [overviewEn, importantEn, duplicatesEn, recognitionEn, trashEn],
}

// lightbox 当前打开的展示位，null 为关闭
const activeIndex = ref<number | null>(null)

const screens = computed(() => {
  const shots = shotSets[locale.value]
  return t.value.showcase.screens.map((screen, index) => ({
    ...screen,
    index: String(index + 1).padStart(2, '0'),
    src: shots[index],
  }))
})

const activeScreen = computed(() =>
  activeIndex.value === null ? null : screens.value[activeIndex.value],
)
</script>

<template>
  <section class="showcase section">
    <div class="container">
      <div class="showcase__head">
        <span class="eyebrow">{{ t.showcase.eyebrow }}</span>
        <h2 class="display display-lg showcase__title">{{ t.showcase.title }}</h2>
        <p class="lead showcase__lead">{{ t.showcase.lead }}</p>
      </div>

      <div class="showcase__grid">
        <figure v-for="(screen, index) in screens" :key="screen.index" class="screen">
          <span class="screen__index mono">{{ screen.index }}</span>
          <div class="screen__device">
            <button
              type="button"
              class="screen__zoom"
              :aria-label="t.lightbox.zoomAria"
              @click="activeIndex = index"
            >
              <PosterShot :src="screen.src" :alt="screen.title" />
            </button>
          </div>
          <figcaption>
            <h3>{{ screen.title }}</h3>
            <p>{{ screen.desc }}</p>
          </figcaption>
        </figure>
      </div>

      <p class="showcase__hint mono">{{ t.showcase.hint }}</p>
    </div>

    <Lightbox
      v-if="activeScreen"
      :src="activeScreen.src"
      :alt="activeScreen.title"
      :close-label="t.lightbox.close"
      @close="activeIndex = null"
    />
  </section>
</template>

<style scoped>
.showcase {
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  background: var(--paper-soft);
}

.showcase__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding-bottom: 60px;
}

.showcase__title {
  margin-top: 22px;
}

.showcase__lead {
  max-width: 460px;
  margin-top: 18px;
  font-size: 15px;
  color: var(--muted);
}

.showcase__grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 24px;
  align-items: start;
}

.screen {
  margin: 0;
}

.screen__index {
  display: block;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
  color: var(--muted);
}

.screen__device {
  margin-block: 22px 20px;
}

.screen:nth-child(even) .screen__device {
  padding-top: 28px;
}

.screen figcaption h3 {
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 600;
}

.screen figcaption p {
  margin-top: 8px;
  font-size: 12.5px;
  line-height: 1.8;
  color: var(--muted);
}

.screen__zoom {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.3s var(--ease);
}

.screen__zoom:hover {
  transform: translateY(-4px);
}

.screen__zoom:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 6px;
  border-radius: var(--radius-l);
}

.showcase__hint {
  margin-top: 40px;
  text-align: center;
  font-size: 12px;
  color: var(--muted);
}

@media (max-width: 1100px) {
  .showcase__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 36px 28px;
    max-width: 820px;
    margin-inline: auto;
  }
}

@media (max-width: 700px) {
  .showcase__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 18px;
    max-width: 460px;
  }

  .screen:nth-child(even) .screen__device {
    padding-top: 0;
  }

  .screen figcaption h3 {
    font-size: 16px;
  }

  .screen figcaption p {
    font-size: 12px;
  }
}
</style>
