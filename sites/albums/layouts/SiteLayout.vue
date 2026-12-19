<script setup lang="ts">
import SiteNav from '../components/site/SiteNav.vue'
import SiteFooter from '../components/site/SiteFooter.vue'
</script>

<template>
  <a class="skip-link" href="#main">跳到主要内容</a>
  <SiteNav />
  <main id="main">
    <router-view />
  </main>
  <SiteFooter />
</template>

<style scoped>
.skip-link {
  position: absolute;
  top: -60px;
  left: 16px;
  z-index: 100;
  padding: 10px 16px;
  border-radius: 999px;
  background: var(--ink);
  color: var(--on-dark);
  font-size: 13px;
  transition: top 0.2s var(--ease);
}

.skip-link:focus {
  top: 12px;
}
</style>
