'use client'

/**
 * 按键解析：纯函数核 + React 环境绑定。
 *
 * resolveKey 为纯函数（别名归一 → 形态回退链），可单测；
 * useKeyResolver 向其注入 React 环境（平台探测），返回绑定的 resolver 函数——
 * Kbd 糖的依赖（`<abbr title>` 展开内收后唯一消费方）。查表是 opt-in：keyValue 显式进 resolver，
 * 字符串内容兼作查表键（back-compat），元素内容不进（原样）。
 */

import { useIsMac } from '#/hooks/use-is-mac.ts'
import { useIsWindows } from '#/hooks/use-is-windows.ts'

import type { KbdPlatform } from './keys.ts'
import { getDefaultKeyDefinition, resolveKeyName } from './keys.ts'

/** resolveKey 的解析环境（纯函数与 useKeyResolver 的内部细节） */
export type ResolveKeyEnv = {
  /** 当前平台类别 */
  platform: KbdPlatform
  /** 是否优先符号形态（glyphs）；false 取文本形态（text） */
  useGlyphs: boolean
}

/** 按键解析结果 */
export type ResolvedKey = {
  /** 视觉显示文本（按 useGlyphs 选择形态并经回退链补齐） */
  display: string
  /** 无障碍标签（完整名称，经回退链补齐） */
  label: string
}

/** 绑定的按键解析器：接受键名，返回解析结果 */
export type KeyResolver = (name: string) => ResolvedKey

/**
 * 解析单个按键的显示文本与无障碍标签（纯函数）。
 *
 * 解析管线：别名归一（平台别名 → 静态别名）→ 内置定义 → 形态回退链。
 * 查表前键名小写化并剥离空白/连字符/下划线（'page up' → 'pageup'，
 * 'caps-lock' → 'capslock'）；显示回退保留原文。
 * 回退链（内置定义上）：
 * - 符号形态：glyphs → text → 原文
 * - 文本形态：text → glyphs → 原文
 * - 无障碍标签：label → text → glyphs → 原文
 *
 * 未知的单字符键名原文大写化（如 'c' → 'C'）。
 *
 * @param name - 原始键名（大小写不敏感）
 * @param env - 解析环境
 * @returns 显示文本与无障碍标签
 * @example
 * resolveKey('mod', { platform: 'mac', useGlyphs: true })
 * // => { display: '⌘', label: 'Command' }
 *
 * resolveKey('control', { platform: 'windows', useGlyphs: false })
 * // => { display: 'Ctrl', label: 'Control' }
 *
 * resolveKey('c', { platform: 'windows', useGlyphs: false })
 * // => { display: 'C', label: 'C' }
 */
export function resolveKey(name: string, env: ResolveKeyEnv): ResolvedKey {
  const fallback = name.length === 1 ? name.toUpperCase() : name
  const canonical = resolveKeyName(name.toLowerCase().replace(/[\s_-]/g, ''), env.platform)
  const merged = getDefaultKeyDefinition(canonical) ?? {}

  const display = env.useGlyphs
    ? (merged.glyphs ?? merged.text ?? fallback)
    : (merged.text ?? merged.glyphs ?? fallback)
  const label = merged.label ?? merged.text ?? merged.glyphs ?? fallback

  return { display, label }
}

// 服务端渲染时 useIsMac/useIsWindows 均返回 false，归一为 linux（文本形态），
// mac 客户端水合后自动切换为符号形态，无水合错误。
function useKbdPlatform(): KbdPlatform {
  const isMac = useIsMac()
  const isWindows = useIsWindows()
  if (isMac) return 'mac'
  if (isWindows) return 'windows'
  return 'linux'
}

/**
 * 返回绑定 React 环境的按键解析器。
 *
 * 注入平台探测（useIsMac/useIsWindows），并为 useGlyphs 取平台默认值
 *（mac 为 true，其余平台为 false）。
 *
 * @param useGlyphs - 是否优先符号形态；缺省时按平台决定
 * @returns 绑定的解析器，可对任意键名调用
 * @example
 * const resolve = useKeyResolver()
 * const { display, label } = resolve('mod')
 */
export function useKeyResolver(useGlyphs?: boolean): KeyResolver {
  const platform = useKbdPlatform()
  const env: ResolveKeyEnv = { platform, useGlyphs: useGlyphs ?? platform === 'mac' }
  return (name) => resolveKey(name, env)
}
