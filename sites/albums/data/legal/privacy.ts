import type { Locale } from '@/i18n'
import type { LegalDoc } from './types'

// 清图（Albums Cleaner）隐私政策：隐私口径以应用实际行为为准（本地处理、不上传照片）
const zh: LegalDoc = {
  eyebrow: 'PRIVACY POLICY',
  title: '隐私政策',
  updated: '最后更新：2026 年 12 月 19 日',
  intro:
    '清图（Albums Cleaner，以下简称「本应用」）是一款在设备本地运行的相册清理工具。本政策说明本应用会访问哪些数据、数据存放在哪里，以及你可以如何控制这些数据。',
  sections: [
    {
      id: 'data-access',
      title: '我们访问哪些数据',
      items: [
        '相册读写权限：用于统计照片与视频的数量和占用空间、查找重复内容、识别截图中的文字，以及在你确认后删除选中项。',
        '照片与视频内容仅在你的设备上读取和处理，不会上传到任何服务器。',
        '本应用不读取通讯录、位置、麦克风、相机或健康数据，也不要求注册账号。',
      ],
    },
    {
      id: 'storage',
      title: '数据如何存储',
      items: [
        '查重特征、文字识别结果与清理进度全部保存在设备本地的应用数据中，退出应用后仍然保留，直到你删除应用。',
        '本应用不运营服务器，也不提供云端同步；换设备或删除应用后，本地数据不会自动迁移。',
        'Pro 购买状态由 App Store 记录，并保存在系统的购买凭证中，用于「恢复购买」。',
      ],
    },
    {
      id: 'control',
      title: '权限与你的控制',
      items: [
        '你可以随时在系统「设置 → 隐私与安全性 → 照片」中撤销或调整为「仅选中的照片」。',
        '每次删除都需要你在应用内勾选，并通过系统弹窗再次确认；删除的照片会进入「最近删除」并保留 30 天。',
        '删除应用即可清除本应用在设备上保存的全部本地数据。',
      ],
    },
    {
      id: 'third-party',
      title: '第三方服务',
      items: [
        '本应用不接入广告或第三方统计分析 SDK。',
        '应用内购买由 Apple 处理，相关支付信息由 Apple 依据其隐私政策处理，本应用无法获取你的支付信息。',
        '除上述情形外，本应用不会向任何第三方共享你的照片或识别结果。',
      ],
    },
  ],
  closing:
    '如果你对本政策有疑问，或希望了解某项数据处理的具体细节，可以通过 App Store 产品页的「App 支持」入口联系我们。',
}

const en: LegalDoc = {
  eyebrow: 'PRIVACY POLICY',
  title: 'Privacy Policy',
  updated: 'Last updated: December 19, 2026',
  intro:
    'Albums Cleaner (the "App") is a photo library cleanup tool that runs on your device. This policy explains what data the App accesses, where it is stored, and how you stay in control.',
  sections: [
    {
      id: 'data-access',
      title: 'What the App accesses',
      items: [
        'Photo library access: used to count photos and videos, measure their size, find duplicates, read text inside screenshots, and delete selected items after you confirm.',
        'Photos and videos are read and processed only on your device. Nothing is uploaded to any server.',
        'The App does not access contacts, location, microphone, camera or health data, and does not require an account.',
      ],
    },
    {
      id: 'storage',
      title: 'Where data is stored',
      items: [
        'Fingerprints, recognized text and cleanup progress are stored locally in the App’s data on your device, and remain until you delete the App.',
        'There is no backend service and no cloud sync; local data does not move with you to another device.',
        'Your Pro purchase is recorded by the App Store and kept in the system purchase receipt so you can restore it.',
      ],
    },
    {
      id: 'control',
      title: 'Permissions and your control',
      items: [
        'You can revoke or narrow photo access at any time in Settings → Privacy & Security → Photos.',
        'Every deletion requires your selection in the App and a second confirmation from iOS. Deleted photos stay in Recently Deleted for 30 days.',
        'Deleting the App removes all local data it stored on your device.',
      ],
    },
    {
      id: 'third-party',
      title: 'Third-party services',
      items: [
        'The App contains no advertising or third-party analytics SDKs.',
        'In-app purchases are handled by Apple. Payment details are processed by Apple under its own privacy policy and are never available to the App.',
        'Beyond the cases above, the App does not share your photos or recognized text with anyone.',
      ],
    },
  ],
  closing:
    'If you have questions about this policy or how a specific piece of data is handled, reach us through App Support on the App Store product page.',
}

export const privacyDocs: Record<Locale, LegalDoc> = { zh, en }
