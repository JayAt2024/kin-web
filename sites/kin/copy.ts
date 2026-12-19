import type { Locale } from '@/i18n'
import { useCopy } from '@/i18n'
import { zh, type Copy } from './copy.zh'
import { en } from './copy.en'

export type { Copy }

// 注册给共享 i18n：切换语言时各组件通过 useSiteCopy() 取到当前字典
export const copy: Record<Locale, Copy> = { zh, en }

/** 站点内组件统一用它取文案，保留字典的类型提示 */
export function useSiteCopy() {
  return useCopy<Copy>()
}
