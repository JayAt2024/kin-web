import Home from './views/Home.vue'
import { HUB } from '../registry'
import { bindSiteMeta, createSiteRouter, type LocaleText } from '@/shared/site-router'

export const SITE_URL = HUB.origin

export const PRERENDER_ROUTES = ['/']

const router = createSiteRouter([
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: {
        zh: 'JayTech · 独立作品入口',
        en: 'JayTech · Independent work',
      } satisfies LocaleText,
      description: {
        zh: 'JayTech 的作品入口：今安记 Kin Health 等独立开发的 iPhone 应用与工具，每个子站独立运营。',
        en: 'The entrance to JayTech projects: independently built iPhone apps and tools such as Kin Health, each on its own sub-site.',
      } satisfies LocaleText,
    },
  },
])

bindSiteMeta(router, SITE_URL)

export default router
