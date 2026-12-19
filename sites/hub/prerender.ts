// 预渲染入口：聚合首页只有一条路由，但仍走统一的构建流程
import { createSSRApp } from 'vue'
import { renderToString } from '@vue/server-renderer'
import App from '@/App.vue'
import router, { PRERENDER_ROUTES, SITE_URL } from './router'
import { copy } from './copy'
import { setCopy } from '@/i18n'

setCopy(copy)

export { PRERENDER_ROUTES, SITE_URL }

export async function renderPage(url: string): Promise<string> {
  const app = createSSRApp(App)
  app.use(router)
  await router.push(url)
  await router.isReady()
  return renderToString(app)
}

export function routeMetaText(url: string, locale: 'zh' | 'en') {
  const meta = router.resolve(url).meta as {
    title?: Record<string, string>
    description?: Record<string, string>
  }
  const pick = (v?: Record<string, string>) => v?.[locale] ?? ''
  return {
    title: pick(meta.title),
    description: pick(meta.description),
  }
}
