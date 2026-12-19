import { computed, ref, watch } from 'vue'

export type Locale = 'zh' | 'en'

// 站点各自独立域名，本地存储互不干扰；键名统一为 jaytech-* 便于识别来源
const STORAGE_KEY = 'jaytech-locale'

// 初始语言：优先读 localStorage（用户手动选择过），否则跟随系统偏好语言
function readInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'zh' || saved === 'en') return saved
  } catch {
    // localStorage 不可用时继续探测系统语言
  }
  // SSR/预渲染环境无浏览器 API，默认中文
  // （不能用 navigator 判断：Node 21+ 也有全局 navigator，但只有 userAgent）
  if (typeof window === 'undefined') return 'zh'
  const lang = (navigator.languages?.[0] ?? navigator.language ?? '').toLowerCase()
  return lang.startsWith('zh') ? 'zh' : 'en'
}

export const locale = ref<Locale>(readInitialLocale())

// 切换语言时的副作用：同步 <html lang> 并写回 localStorage
watch(locale, (next) => {
  document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en'
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // 隐私模式等场景写入失败可忽略
  }
})

// 首次加载时同步 <html lang>（不触发存储写入；SSR 环境跳过）
if (typeof document !== 'undefined') {
  document.documentElement.lang = locale.value === 'zh' ? 'zh-CN' : 'en'
}

export function setLocale(next: Locale) {
  locale.value = next
}

export function toggleLocale() {
  locale.value = locale.value === 'zh' ? 'en' : 'zh'
}

/* ------------------------------------------------------------------ */
/* 站点文案字典                                                          */
/* 各站点在 main.ts / prerender.ts 里通过 setCopy 注册自己的字典，        */
/* 共享组件只依赖 useCopy()，不感知具体站点。                             */
/* ------------------------------------------------------------------ */

// 字典结构由各站点自行定义，这里只保证「按语言取一份」
type CopyTable = Record<Locale, unknown>

const copy = ref<CopyTable | null>(null)

export function setCopy(table: CopyTable) {
  copy.value = table
}

/** 返回当前语言的站点文案（响应式，locale 切换时自动更新） */
export function useCopy<T = any>() {
  return computed(() => copy.value?.[locale.value] as T)
}
