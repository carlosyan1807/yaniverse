/**
 * Vite 插件：把 design 主题 CSS 写入磁盘。
 *
 * - `configResolved` / `buildStart` 时按 palette + selectors 生成 CSS。
 * - 不传 `outputPath` 时只保留配置加载能力，不落盘。
 * - 传 `configFile` 时在 dev 下监听配置文件并重新生成。
 *
 * 用法：
 * ```ts
 * import { createDesignPlugin } from '@yaniverse/design/plugins/vite'
 * import { designConfig } from './design.config'
 *
 * export default defineConfig({
 *   plugins: [
 *     createDesignPlugin({
 *       palette: designConfig.palette,
 *       outputPath: 'src/styles/design-theme.gen.css',
 *       configFile: 'design.config.ts',
 *     }),
 *   ],
 * })
 * ```
 */

import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

import type { Plugin, ViteDevServer } from 'vite'
import { isRunnableDevEnvironment } from 'vite'

import { DEFAULT_PALETTE_CONFIG, DEFAULT_SELECTORS } from '../colors/config.ts'
import { buildCSSPalette } from '../colors/css.ts'
import type { CSSSelectors, PaletteConfig } from '../colors/types.ts'

export interface DesignPluginOptions {
  /** 主题配置；缺省使用 design 的默认 palette */
  palette?: PaletteConfig
  /** 选择器配置；缺省使用默认选择器 */
  selectors?: CSSSelectors
  /** 输出 CSS 路径（相对 Vite root）；不传则跳过落盘 */
  outputPath?: string
  /** 设计配置文件路径（相对 Vite root）；传了才在 dev 下 watch */
  configFile?: string
}

const BANNER = '/* 此文件由 @yaniverse/design Vite 插件自动生成，勿手动编辑。 */\n\n'

function writeThemeCss(palette: PaletteConfig, selectors: CSSSelectors, outputAbs: string): void {
  const css = BANNER + buildCSSPalette(palette, selectors)
  mkdirSync(dirname(outputAbs), { recursive: true })
  writeFileSync(outputAbs, css, 'utf-8')
}

export function createDesignPlugin(options: DesignPluginOptions = {}): Plugin {
  const palette = options.palette ?? DEFAULT_PALETTE_CONFIG
  const selectors = options.selectors ?? DEFAULT_SELECTORS

  let root = process.cwd()
  let outputAbs = ''

  return {
    name: 'yaniverse-design',
    enforce: 'pre',

    configResolved(resolvedConfig) {
      root = resolvedConfig.root
      if (options.outputPath) {
        outputAbs = resolve(root, options.outputPath)
        writeThemeCss(palette, selectors, outputAbs)
      }
    },

    buildStart() {
      if (outputAbs) writeThemeCss(palette, selectors, outputAbs)
    },

    configureServer(server: ViteDevServer) {
      if (!options.outputPath || !options.configFile) return

      const watchPath = resolve(root, options.configFile)

      const regenerate = async () => {
        const mod = server.moduleGraph.getModuleById(watchPath)
        if (mod) server.moduleGraph.invalidateModule(mod)

        try {
          let fresh: Record<string, unknown>
          if (isRunnableDevEnvironment(server.environments.ssr)) {
            fresh = await server.environments.ssr.runner.import(watchPath)
          } else {
            fresh = await server.ssrLoadModule(watchPath)
          }
          const freshPalette = fresh.sharedColorsConfig ?? fresh.designConfig
          if (freshPalette) {
            writeThemeCss(freshPalette as PaletteConfig, selectors, outputAbs)
          }
          server.ws.send({ type: 'full-reload' })
        } catch (err) {
          process.stderr.write(`[yaniverse-design] Failed to reload design config: ${String(err)}\n`)
        }
      }

      server.watcher.add(watchPath)
      server.watcher.on('change', (changedPath: string) => {
        if (resolve(changedPath) === watchPath) {
          process.stdout.write('[yaniverse-design] design config changed, regenerating theme CSS...\n')
          regenerate()
        }
      })
    },
  }
}

export default createDesignPlugin
