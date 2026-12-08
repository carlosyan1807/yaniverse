/**
 * Nitro 插件：在 Nitro 启动时生成设计主题 CSS。
 *
 * Nitro 是 TanStack Start / Nuxt 底层服务端引擎。不传 `outputPath` 时跳过落盘，
 * 只保留插件形状；不再猜测应用的 `src/app/...` 路径。
 */

import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

import { DEFAULT_PALETTE_CONFIG, DEFAULT_SELECTORS } from '../colors/config.ts'
import { buildCSSPalette } from '../colors/css.ts'
import type { CSSSelectors, PaletteConfig } from '../colors/types.ts'

export interface DesignNitroPluginOptions {
  /** 主题配置；缺省使用 design 的默认 palette */
  palette?: PaletteConfig
  /** 选择器配置；缺省使用默认选择器 */
  selectors?: CSSSelectors
  /** 输出 CSS 路径（相对 Nitro 工作目录）；不传则跳过落盘 */
  outputPath?: string
}

const BANNER = '/* 此文件由 @yaniverse/design Nitro 插件自动生成，勿手动编辑。 */\n\n'

function writeThemeCss(palette: PaletteConfig, selectors: CSSSelectors, outputPath: string): void {
  const outputAbs = resolve(process.cwd(), outputPath)
  const css = BANNER + buildCSSPalette(palette, selectors)
  mkdirSync(dirname(outputAbs), { recursive: true })
  writeFileSync(outputAbs, css, 'utf-8')
}

export function createDesignNitroPlugin(options: DesignNitroPluginOptions = {}) {
  const palette = options.palette ?? DEFAULT_PALETTE_CONFIG
  const selectors = options.selectors ?? DEFAULT_SELECTORS
  const outputPath = options.outputPath

  const write = () => {
    if (outputPath) writeThemeCss(palette, selectors, outputPath)
  }

  return {
    name: 'yaniverse-design-nitro',

    vite: {
      name: 'yaniverse-design-nitro',
      enforce: 'pre' as const,
      configResolved: write,
      buildStart: write,
    },

    nitro: {
      name: 'yaniverse-design-nitro',
      config: {} as Record<string, unknown>,
    },

    setup(nitro: { hooks: { hook: (name: string, fn: () => void) => void } }) {
      nitro.hooks.hook('nitro:init', write)
    },
  }
}

export default createDesignNitroPlugin
