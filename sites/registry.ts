import type { Locale } from '@/i18n'

// 子站清单：新增一个子站（albumssaver 之后的站）只需要在这里加一项，
// 聚合首页的卡片、SEO 文案、构建脚本都会自动跟随。
export interface SiteMeta {
  /** 与 sites/<id>/ 目录同名，也是构建产物目录名 */
  id: string
  /** 站点主域名 */
  host: string
  /** 带协议的真实源，用于 canonical / og:url / 预渲染链接补全 */
  origin: string
  brand: Record<Locale, string>
  /** 一句话介绍，显示在聚合首页卡片上 */
  summary: Record<Locale, string>
  /** live = 已上线；soon = 占位建设中 */
  status: 'live' | 'soon'
}

export const SITES: SiteMeta[] = [
  {
    id: 'kin',
    host: 'kinhealth.jaytech.top',
    origin: 'https://kinhealth.jaytech.top',
    brand: { zh: '今安记', en: 'Kin Health' },
    summary: {
      zh: 'iPhone 家庭健康记录工具：慢病档案、趋势、用药提醒，数据只留在本机。',
      en: 'Family health records for iPhone: condition profiles, trends and reminders — data stays on device.',
    },
    status: 'live',
  },
  {
    id: 'albums',
    host: 'albumssaver.jaytech.top',
    origin: 'https://albumssaver.jaytech.top',
    brand: { zh: 'Albums Saver', en: 'Albums Saver' },
    summary: {
      zh: '相册清理工具：标记重要项目、查找重复照片、识别截图文字，确认后再删除，全程本地运行。',
      en: 'Photo cleanup for iPhone and iPad: mark important items, find duplicates, read screenshots, then delete only what you confirm — entirely on device.',
    },
    status: 'live',
  },
]

export const SITES_BY_ID = Object.fromEntries(SITES.map((item) => [item.id, item])) as Record<
  string,
  SiteMeta
>

// 聚合入口自身（www.jaytech.top），不进入子站卡片列表
export const HUB = {
  host: 'www.jaytech.top',
  origin: 'https://www.jaytech.top',
}
