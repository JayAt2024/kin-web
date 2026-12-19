<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useSiteCopy } from '../../copy'

const t = useSiteCopy()
const router = useRouter()

// 任意页面点「返回首页」都回到根路由顶部
async function backHome() {
  if (router.currentRoute.value.path !== '/') {
    await router.push('/')
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="footer">
    <div class="container footer__top">
      <div class="footer__brand">
        <span class="footer__name">{{ t.nav.brand }}</span>
        <p class="footer__note">{{ t.footer.note }}</p>
      </div>

      <div class="footer__columns">
        <div class="footer__column">
          <span class="mono">{{ t.footer.productTitle }}</span>
          <a href="#features">{{ t.footer.features }}</a>
          <a href="#pro">{{ t.footer.pro }}</a>
          <a href="#faq">{{ t.footer.faq }}</a>
        </div>

        <div class="footer__column">
          <span class="mono">{{ t.footer.legalTitle }}</span>
          <router-link to="/privacy">{{ t.footer.privacy }}</router-link>
          <router-link to="/terms">{{ t.footer.terms }}</router-link>
          <router-link to="/disclaimer">{{ t.footer.disclaimer }}</router-link>
        </div>
      </div>
    </div>

    <div class="container footer__bottom">
      <span class="mono">© {{ new Date().getFullYear() }} {{ t.nav.brand }} · {{ t.footer.copyright }}</span>
      <button type="button" class="mono footer__home" @click="backHome">
        {{ t.footer.backHome }} ↑
      </button>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-block: 64px 40px;
  border-top: 1px solid var(--line);
  background: var(--paper);
}

.footer__top {
  display: flex;
  justify-content: space-between;
  gap: 48px;
}

.footer__name {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
}

.footer__note {
  max-width: 360px;
  margin-top: 14px;
  font-size: 13px;
  line-height: 1.8;
  color: var(--muted);
}

.footer__columns {
  display: flex;
  gap: 72px;
}

.footer__column {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer__column a {
  font-size: 13px;
  color: var(--ink-2);
  transition: color 0.2s var(--ease);
}

.footer__column a:hover {
  color: var(--accent);
}

.footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 56px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
}

.footer__home {
  padding: 0;
  border: 0;
  background: none;
  color: var(--muted);
  cursor: pointer;
  transition: color 0.2s var(--ease);
}

.footer__home:hover {
  color: var(--accent);
}

@media (max-width: 900px) {
  .footer__top {
    flex-direction: column;
    gap: 32px;
  }

  .footer__columns {
    gap: 56px;
  }

  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
    margin-top: 40px;
  }
}
</style>
