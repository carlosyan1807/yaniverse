'use client'

import { createContext } from '#/utils/index.ts'

/**
 * Group → Kbd 的非样式继承通道（useGlyphs）。
 *
 * 样式（variant/size/appearance）走 StyleContext；useGlyphs 非 recipe 变体，
 * 进不了样式上下文——Group 经此下发，叶子显式 useGlyphs 优先，
 * 无 Group 时回退平台默认（见 useKeyResolver）。
 */
export const [KbdGroupOptionsContext, useKbdGroupOptions] = createContext<{
  useGlyphs?: boolean | undefined
}>({
  name: 'KbdGroupOptionsContext',
  strict: false,
  defaultValue: {},
})
