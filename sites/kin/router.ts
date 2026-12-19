import SiteLayout from './layouts/SiteLayout.vue'
import Home from './views/Home.vue'
import LegalView from './views/LegalView.vue'
import { SITES_BY_ID } from '../registry'
import { bindSiteMeta, createSiteRouter, type LocaleText } from '@/shared/site-router'

// 站点基础信息统一来自 sites/registry.ts
export const site = SITES_BY_ID.kin

// 正式域名：境内解析到阿里云 ECS、境外解析到 GitHub Pages（DNS 分线路）
export const SITE_URL = site.origin

// 预渲染需要生成的静态路由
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
            zh: '今安记 Kin Health · 家庭健康记录，只留在这台 iPhone',
            en: 'Kin Health · Family health records that stay on your iPhone',
          } satisfies LocaleText,
          description: {
            zh: '今安记（Kin Health）是一款 iPhone 家庭健康记录工具：慢病档案、趋势图、用药提醒与就诊计划。数据只保存在本机，不收集、不上传、无广告。',
            en: 'Kin Health is a family health records app for iPhone: chronic condition profiles, trends, medication reminders and care plans. Data stays on device — no account, no server, no ads.',
          } satisfies LocaleText,
        },
      },
      {
        path: 'privacy',
        name: 'Privacy',
        component: LegalView,
        props: { kind: 'privacy' },
        meta: {
          title: { zh: '隐私政策 · 今安记', en: 'Privacy Policy · Kin Health' } satisfies LocaleText,
          description: {
            zh: '今安记（Kin Health）隐私政策：不接入统计与广告 SDK，全部数据仅保存在设备上的应用沙盒内，开发者无法访问。',
            en: 'Kin Health privacy policy: no analytics or ad SDKs, all data stays in the on-device app sandbox and is never accessible to the developer.',
          } satisfies LocaleText,
        },
      },
      {
        path: 'terms',
        name: 'Terms',
        component: LegalView,
        props: { kind: 'terms' },
        meta: {
          title: { zh: '服务条款 · 今安记', en: 'Terms of Service · Kin Health' } satisfies LocaleText,
          description: {
            zh: '今安记（Kin Health）服务条款：个人与家庭健康信息记录工具，不是医疗器械，不提供诊断或用药建议。',
            en: 'Kin Health terms of service: a personal and family health record tool, not a medical device, and does not provide diagnosis or medical advice.',
          } satisfies LocaleText,
        },
      },
      {
        path: 'disclaimer',
        name: 'Disclaimer',
        component: LegalView,
        props: { kind: 'disclaimer' },
        meta: {
          title: { zh: '免责声明与隐私声明 · 今安记', en: 'Disclaimer & Privacy Notice · Kin Health' } satisfies LocaleText,
          description: {
            zh: '今安记（Kin Health）免责声明与隐私声明：数据仅存于设备沙盒，不构成医疗建议，健康决策请遵循专业医生判断。',
            en: 'Kin Health disclaimer & privacy notice: data stays in the on-device sandbox, no medical advice is provided, and all health decisions should follow a physician\'s judgment.',
          } satisfies LocaleText,
        },
      },
    ],
  },
])

bindSiteMeta(router, SITE_URL)

export default router
