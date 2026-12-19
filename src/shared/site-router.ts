import { watch } from 'vue'
import { createRouter, createMemoryHistory, createWebHistory } from 'vue-router'
import type { RouteLocationNormalizedLoadedGeneric, RouteRecordRaw, Router } from 'vue-router'
import { locale } from '@/i18n'

// 所有站点的路由 meta 文案都按中/英两套书写
export type LocaleText = Record<'zh' | 'en', string>

// 路由 base 与 vite base 保持一致：CI 注入子路径时为子路径，本地为 /
function routerBase(): string {
  return import.meta.env.BASE_URL.startsWith('/') ? import.meta.env.BASE_URL : '/'
}

/**
 * 按站点创建路由：history 模式配合预渲染；SSR 环境用内存路由。
 * 带 hash（如 /#pro）时平滑滚动到对应区块并避开吸顶导航，否则回到页首。
 */
export function createSiteRouter(routes: RouteRecordRaw[]) {
  const base = routerBase()
  return createRouter({
    history: import.meta.env.SSR ? createMemoryHistory(base) : createWebHistory(base),
    scrollBehavior(to) {
      if (to.hash) return { el: to.hash, top: 76, behavior: 'smooth' }
      return { top: 0 }
    },
    routes,
  })
}

// 更新 <meta> 标签（name 或 property 两类）
function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** 浏览器端按路由 meta 同步 title / description / og:*，locale 切换时同步更新 */
export function bindSiteMeta(router: Router, siteUrl: string) {
  function sync(to: RouteLocationNormalizedLoadedGeneric) {
    // 预渲染（SSR）环境没有 document，meta 同步仅在浏览器端执行
    if (typeof document === 'undefined') return
    const title = (to.meta.title as LocaleText | undefined)?.[locale.value] ?? ''
    const description = (to.meta.description as LocaleText | undefined)?.[locale.value] ?? ''
    const url = `${siteUrl}${to.path === '/' ? '/' : to.path}`

    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:locale', locale.value === 'zh' ? 'zh_CN' : 'en_US')
  }

  router.afterEach(sync)
  watch(locale, () => sync(router.currentRoute.value))
}
