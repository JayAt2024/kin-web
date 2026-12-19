import type { Locale } from '@/i18n'
import type { LegalDoc } from './types'

// 清图（Albums Cleaner）免责声明：说明清理结果与数据恢复的边界
const zh: LegalDoc = {
  eyebrow: 'DISCLAIMER',
  title: '免责声明',
  updated: '最后更新：2026 年 12 月 19 日',
  intro:
    '本页说明清图（Albums Cleaner）在清理结果、数据恢复与隐私方面的边界。使用本应用前请阅读，并自行完成必要的备份。',
  sections: [
    {
      id: 'result',
      title: '清理结果依赖算法判断',
      items: [
        '重复判定基于照片相似度计算，结果会随「查重严格度」变化，可能存在漏判或误判。',
        '应用只负责找出候选项，最终保留与删除始终由你勾选确认。',
        '文字识别同样可能受截图清晰度、字体与语言影响，请以识别结果为准自行核对。',
      ],
    },
    {
      id: 'recovery',
      title: '不提供数据恢复',
      items: [
        '本应用不是数据恢复工具，无法找回已从「最近删除」中清除的照片。',
        '删除操作通过系统相册执行，处理结果取决于系统状态与权限；本应用无法干预。',
        '因未备份、误确认或在系统层面清空「最近删除」造成的数据丢失，开发者不承担责任。',
      ],
    },
    {
      id: 'privacy-notice',
      title: '隐私声明',
      items: [
        '全部处理在设备本地完成，不上传照片与识别结果，也不收集使用行为。',
        '应用仅申请相册权限；权限范围由系统控制，你可以随时在设置中调整。',
      ],
    },
    {
      id: 'backup',
      title: '使用建议',
      items: [
        '大规模清理前，先通过 iCloud 或电脑完成一次完整备份。',
        '把家人照片、证件与重要截图标记为重要项目，避免它们出现在候选项里。',
        '首次使用时建议保持「适中」严格度，熟悉流程后再调整。',
      ],
    },
  ],
  closing: '继续使用本应用即表示你理解并接受以上说明。',
}

const en: LegalDoc = {
  eyebrow: 'DISCLAIMER',
  title: 'Disclaimer',
  updated: 'Last updated: December 19, 2026',
  intro:
    'This page explains the limits of Albums Cleaner regarding cleanup results, data recovery and privacy. Please read it and keep your own backup before use.',
  sections: [
    {
      id: 'result',
      title: 'Results depend on matching',
      items: [
        'Duplicate detection is based on photo similarity, so results change with the strictness setting and may include false positives or misses.',
        'The App only proposes candidates; keeping or deleting is always confirmed by you.',
        'Text recognition can be affected by screenshot quality, typefaces and language. Please verify the output yourself.',
      ],
    },
    {
      id: 'recovery',
      title: 'No data recovery',
      items: [
        'The App is not a recovery tool and cannot restore photos once they are removed from Recently Deleted.',
        'Deletion is performed through the system photo library, so the outcome depends on system state and permissions.',
        'The developer is not liable for data loss caused by skipping a backup, confirming the wrong selection, or emptying Recently Deleted at the system level.',
      ],
    },
    {
      id: 'privacy-notice',
      title: 'Privacy notice',
      items: [
        'All processing happens on device. Photos and recognized text are never uploaded, and usage is not tracked.',
        'The App requests photo library access only; the scope is controlled by iOS and can be changed in Settings at any time.',
      ],
    },
    {
      id: 'backup',
      title: 'Recommendations',
      items: [
        'Take a full backup through iCloud or a computer before a large cleanup.',
        'Mark family photos, documents and important screenshots as important so they never appear as candidates.',
        'Start with the balanced strictness setting and adjust it once you know the flow.',
      ],
    },
  ],
  closing: 'Continuing to use the App means you understand and accept the notes above.',
}

export const disclaimerDocs: Record<Locale, LegalDoc> = { zh, en }
