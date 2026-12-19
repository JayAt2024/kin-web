<script setup lang="ts">
// 统一按「手机屏幕 + 机身边框」呈现：截图完整显示，不做裁切
defineProps<{ src: string; alt: string }>()
</script>

<template>
  <div class="shot">
    <img :src="src" :alt="alt" loading="lazy" decoding="async" />
  </div>
</template>

<style scoped>
.shot {
  display: grid;
  place-items: center;
  overflow: hidden;
  aspect-ratio: 1206 / 1835;
  border-radius: var(--radius-l);
  background: #fbeeef;
}

.shot img {
  height: 100%;
  width: auto;
  border: 6px solid #1c1c1e;
  border-radius: 30px;
  box-shadow: 0 18px 40px rgba(21, 26, 36, 0.12);
}
</style>
