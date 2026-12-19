import type { Locale } from '@/i18n'
import type { LegalDoc } from './types'

// 清图（Albums Cleaner）服务条款
const zh: LegalDoc = {
  eyebrow: 'TERMS OF SERVICE',
  title: '服务条款',
  updated: '最后更新：2026 年 12 月 19 日',
  intro:
    '本条款是你与清图（Albums Cleaner）开发者之间关于使用本应用的约定。下载、安装或使用本应用，即表示你已阅读并同意本条款。',
  sections: [
    {
      id: 'license',
      title: '使用许可',
      items: [
        '你获得一项个人的、非独占的、不可转让的许可，在你自己拥有或控制的 Apple 设备上使用本应用。',
        '本应用通过 App Store 分发，Apple 的标准最终用户许可协议同样适用；两者冲突时，以更具体的一方为准。',
        '不得对本应用进行反向工程、破解、转售或用于违法用途，法律强制允许的情形除外。',
      ],
    },
    {
      id: 'purchase',
      title: '付费与退款',
      items: [
        'Pro 为一次性买断，永久解锁本应用的全部功能，不包含订阅，也不会自动续费。',
        '实际价格以 App Store 页面显示为准；支付、账单与退款均由 Apple 处理。',
        '退款请通过 Apple 的购买记录申请，开发者无法直接为你办理退款或查看你的支付信息。',
      ],
    },
    {
      id: 'responsibility',
      title: '你的责任',
      items: [
        '清理操作由你自行决定并发起。请在删除前确认选中项，重要内容建议先标记为重要项目。',
        '本应用不提供数据恢复功能；删除的照片依赖系统「最近删除」保留 30 天，超期后无法通过本应用找回。',
        '建议在进行大规模清理前，通过 iCloud 或电脑完成一次备份。',
      ],
    },
    {
      id: 'changes',
      title: '服务变更与终止',
      items: [
        '我们可能随系统版本更新调整功能或停止维护本应用；重大变更会在 App Store 更新说明中体现。',
        '如你违反本条款，你可以随时停止使用并删除本应用。',
        '本条款适用你 Apple 账号所在国家或地区的法律法规；如发生争议，应先行友好协商。',
      ],
    },
  ],
  closing: '如对本条款有疑问，可以通过 App Store 产品页的「App 支持」入口联系我们。',
}

const en: LegalDoc = {
  eyebrow: 'TERMS OF SERVICE',
  title: 'Terms of Service',
  updated: 'Last updated: December 19, 2026',
  intro:
    'These terms govern your use of Albums Cleaner. By downloading, installing or using the App, you confirm that you have read and agree to them.',
  sections: [
    {
      id: 'license',
      title: 'License',
      items: [
        'You are granted a personal, non-exclusive, non-transferable licence to use the App on Apple devices you own or control.',
        'The App is distributed through the App Store, so Apple’s standard end-user licence agreement also applies. Where the two differ, the more specific terms govern.',
        'You may not reverse engineer, crack, resell or misuse the App, except where mandatory law allows it.',
      ],
    },
    {
      id: 'purchase',
      title: 'Purchases and refunds',
      items: [
        'Pro is a one-time purchase that permanently unlocks all features. It is not a subscription and does not auto-renew.',
        'The price shown on the App Store applies. Payment, billing and refunds are handled by Apple.',
        'Refunds must be requested through your Apple purchase history; the developer cannot issue refunds or see your payment details.',
      ],
    },
    {
      id: 'responsibility',
      title: 'Your responsibility',
      items: [
        'Cleanup is always started and confirmed by you. Review your selection before deleting, and mark anything important first.',
        'The App does not recover deleted data. Deleted photos rely on Recently Deleted, which keeps them for 30 days, after which the App cannot bring them back.',
        'Before a large cleanup, back up your library through iCloud or a computer.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes and termination',
      items: [
        'Features may change or maintenance may stop alongside OS updates; significant changes will be described in App Store release notes.',
        'If you do not accept these terms, you may stop using the App and delete it at any time.',
        'These terms are governed by the laws of the country or region associated with your Apple Account; disputes should first be resolved through good-faith discussion.',
      ],
    },
  ],
  closing:
    'If you have questions about these terms, reach us through App Support on the App Store product page.',
}

export const termsDocs: Record<Locale, LegalDoc> = { zh, en }
