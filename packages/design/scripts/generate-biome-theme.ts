/**
 * 生成 biome.gen.css：仅服务 Biome/IDE 的 Tailwind 类排序。
 *
 * - 内容 = Tailwind 内置工具 + design 源样式 + 默认 palette 的 `@theme inline` 语义键映射。
 * - 不进入 dist、不参与发布，也不得被任何运行入口 @import。
 * - storybook/starlight 落地自己的 global.css 后删除本文件与生成脚本。
 *
 * 手动运行：
 *   pnpm --filter @yaniverse/design build:biome
 */

import { DEFAULT_PALETTE_CONFIG } from '../src/colors/config.ts'
import { buildCSSVariables, resolvePaletteConfig } from '../src/colors/css.ts'
import { createBanner, logger, resolveScriptPath, writeFile } from './utils.ts'

const BIOME_THEME_PATH = resolveScriptPath('../biome.gen.css')

const BANNER = createBanner({
  source: 'scripts/generate-biome-theme.ts',
  note: '仅供 biome/IDE 的类排序使用（tailwind.stylesheet）。不进入 dist、不参与发布；禁止被任何运行入口 @import。',
})

function buildBiomeTheme(): string {
  const light = resolvePaletteConfig(DEFAULT_PALETTE_CONFIG, 'light')
  const dark = resolvePaletteConfig(DEFAULT_PALETTE_CONFIG, 'dark')
  const { themeInline } = buildCSSVariables(light, dark)

  return `${[BANNER.trimEnd(), '', '@import "tailwindcss";', '@import "./src/styles/index.css";', '', themeInline.trimEnd()].join('\n')}\n`
}

async function main(): Promise<void> {
  await writeFile(BIOME_THEME_PATH, buildBiomeTheme())
}

main().catch((error: unknown) => {
  logger.error('生成 biome.gen.css 失败', error)
  process.exitCode = 1
})
