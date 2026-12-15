import type { CreateToasterProps } from '@yaniverse/react/components'

/** 所有 story 共用的 toaster 行为参数（与真实用法一致：模块级单例 + createToaster 统一配置） */
export const toasterOptions = { gap: 16, overlap: true, max: 6 } as const satisfies CreateToasterProps

// 模块级 toaster 单例：与应用侧真实用法一致（全局单例，任意处可 toaster.xxx 触发）。
// 每个 story 独立 store，避免切换 story 时残留的 toast 串场。

export const triggerButton =
  'rounded-md border border-edge px-3 py-1.5 text-sm text-ink transition-colors hover:bg-neutral hover:text-on-neutral'
