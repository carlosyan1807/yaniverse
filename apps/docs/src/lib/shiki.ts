/**
 * 构建期 shiki 主题解析（模块级缓存，全站只算一次）。
 *
 * 主题对跟随 Starlight 的 `expressiveCode` 配置（`virtual:starlight/user-config`），
 * token 色与页面内 Expressive Code 代码块一致；未配置（或 `false`）时回退 night-owl 对。
 * 亮暗归属由 shiki 返回的主题 `type` 判定，与 `themes` 数组顺序无关。
 */
import starlightConfig from 'virtual:starlight/user-config'
import { bundledThemes } from 'shiki'

/** shiki 的 `themes` 形参带字符串索引签名，具体键与索引签名取交集才能直接传入。 */
type ThemePair = Record<string, string> & { light: string; dark: string }

/** 未配置 expressiveCode（或设为 `false`）时的默认主题对。 */
const DEFAULT_THEMES: ThemePair = { light: 'night-owl-light', dark: 'night-owl' }

/** Starlight 的私有主题别名 → shiki 内置主题（token 前景色与原版一致）。 */
const STARLIGHT_ALIASES: Record<string, string> = {
  'starlight-dark': 'night-owl',
  'starlight-light': 'night-owl-light',
}

/** 解析主题对：按 shiki 的主题元数据判亮暗，顺序无关。 */
async function computeThemes(): Promise<ThemePair> {
  const ec = starlightConfig.expressiveCode
  if (!ec || typeof ec !== 'object') return DEFAULT_THEMES

  const declared = (ec as { themes?: unknown }).themes
  if (!Array.isArray(declared) || declared.length === 0) return DEFAULT_THEMES

  const resolved = await Promise.all(
    declared.map(async (name) => {
      if (typeof name !== 'string') throw new Error('[code] themes 只支持主题名')
      const target = STARLIGHT_ALIASES[name] ?? name
      const loader = bundledThemes[target as keyof typeof bundledThemes]
      if (!loader) throw new Error(`[code] 未知的 shiki 主题：${name}`)
      const loaded = await loader()
      return { name: target, type: loaded.default.type }
    }),
  )

  const light = resolved.find((theme) => theme.type === 'light')
  const dark = resolved.find((theme) => theme.type === 'dark')
  if (!light || !dark) throw new Error('[code] expressiveCode.themes 需同时包含亮色与暗色主题')

  return { light: light.name, dark: dark.name }
}

let themesPromise: Promise<ThemePair> | undefined

/** 主题解析只在首次调用时做一次，后续渲染复用。 */
export function resolveThemes(): Promise<ThemePair> {
  themesPromise ??= computeThemes()
  return themesPromise
}
