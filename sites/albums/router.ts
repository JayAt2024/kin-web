import SiteLayout from './layouts/SiteLayout.vue'
import Home from './views/Home.vue'
import LegalView from './views/LegalView.vue'
import { SITES_BY_ID } from '../registry'
import { bindSiteMeta, createSiteRouter, type LocaleText } from '@/shared/site-router'

export const site = SITES_BY_ID.albums

export const SITE_URL = site.origin

export const PRERENDER_ROUTES = ['/', '/privacy', '/terms', '/disclaimer']

const router = createSiteRouter([
  {
    path: '/',
    component: SiteLayout,
    children: [
      {
        path: '',
        name: 'Home',
        component: Home,
        meta: {
          title: {
            zh: 'Albums Saver · 相册清理：先标记要留的，再清理多余的',
            en: 'Albums Saver · Mark what you keep, clean up the rest',
          } satisfies LocaleText,
          description: {
            zh: 'Albums Saver 是一款在设备本地运行的相册清理工具：标记重要项目、查找重复照片、识别截图文字，确认后再删除。不上传照片，不需要账号。',
            en: 'Albums Saver is an on-device photo cleanup app for iPhone and iPad: mark important items, find duplicates, read text inside screenshots, then delete only what you confirm. No uploads, no account.',
          } satisfies LocaleText,
        },
      },
      {
        path: 'privacy',
        name: 'Privacy',
        component: LegalView,
        props: { kind: 'privacy' },
        meta: {
          title: { zh: '隐私政策 · Albums Saver', en: 'Privacy Policy · Albums Saver' } satisfies LocaleText,
          description: {
            zh: 'Albums Saver 隐私政策：查重、文字识别与删除全部在设备本地完成，不上传照片，不收集识别结果，也不需要注册账号。',
            en: 'Albums Saver privacy policy: duplicate matching, text recognition and deletion run on device. Photos are never uploaded and results are never collected.',
          } satisfies LocaleText,
        },
      },
      {
        path: 'terms',
        name: 'Terms',
        component: LegalView,
        props: { kind: 'terms' },
        meta: {
          title: { zh: '服务条款 · Albums Saver', en: 'Terms of Service · Albums Saver' } satisfies LocaleText,
          description: {
            zh: 'Albums Saver 服务条款：使用许可、Pro 一次性买断与退款说明、清理操作的责任边界。',
            en: 'Albums Saver terms of service: licence, one-time Pro purchase and refunds, and your responsibility for cleanup decisions.',
          } satisfies LocaleText,
        },
      },
      {
        path: 'disclaimer',
        name: 'Disclaimer',
        component: LegalView,
        props: { kind: 'disclaimer' },
        meta: {
          title: { zh: '免责声明 · Albums Saver', en: 'Disclaimer · Albums Saver' } satisfies LocaleText,
          description: {
            zh: 'Albums Saver 免责声明：清理结果依赖相似度判断，应用不提供数据恢复功能，请在清理前自行备份。',
            en: 'Albums Saver disclaimer: cleanup results depend on similarity matching, the app offers no data recovery, and you should back up before cleaning.',
          } satisfies LocaleText,
        },
      },
    ],
  },
])

bindSiteMeta(router, SITE_URL)

export default router
