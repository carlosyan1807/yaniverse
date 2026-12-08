/**
 * 生成 src/styles/colors.gen.css：将全量色板以 plain @theme + light-dark() 输出。
 *
 * - plain @theme 逐 token 树摇（未被 utility / var() 引用的 token 不输出）；
 *   light-dark() 跟 color-scheme（由 data-appearance 驱动，color-scheme 规则另处输出）。
 * - 实色 31 scales × 12：--color-{name}-{i}（自动切换）。
 * - alpha 31 scales × 12：--color-{name}-a{i}（自动切换）；
 *   数据源 {name}P3A / {name}DarkP3A（对象内键名为 {name}A{i}）。
 * - white / black 无明暗变体，单套 --color-{white,black}-a{i}（源 whiteP3A / blackP3A）。
 * - 无 -dark- 逃生口：恒定深色诉求走 color-scheme 钉死（如认证页星空区 scheme-dark）。
 *
 * 仅在有新色板或 Radix 更新时手动运行：
 *   pnpm --filter @yaniverse/design build:colors
 */

import * as radix from '@radix-ui/colors'
import Color from 'colorjs.io'

import { SCALE_NAMES } from '../src/colors/config.ts'
import { formatOklch } from '../src/colors/utils.ts'
import { createBanner, logger, resolveScriptPath, writeFile } from './utils.ts'

const COLORS_CSS_PATH = resolveScriptPath('../src/styles/colors.gen.css')

const BANNER = createBanner({
  source: 'scripts/generate-colors.ts',
  note: '使用 plain @theme + light-dark() — 未使用的 token 不输出到 CSS；切换跟 color-scheme。',
})

function toOklchStr(p3Str: string): string {
  const c = new Color(p3Str).to('oklch')
  const [l, ch, h] = c.coords
  return formatOklch([l ?? 0, ch ?? 0, h ?? 0])
}

function toOklchAlphaStr(cssStr: string): string {
  const c = new Color(cssStr)
  const alpha = c.alpha
  // alpha = 0 的纯透明色：oklch 换算 L/C/H 无意义（源只有透明度，如 grayDarkP3A grayA1
  // color(display-p3 0 0 0 / 0) 实为 transparent），直接输出其余同族可解析的 fallback。
  // 这里保留 colorjs 换算值但显式写 / 0，保证 hue=0 而非随机通道残留。
  if (alpha === 0) return 'oklch(0% 0 0 / 0)'
  const withAlpha = c.to('oklch')
  withAlpha.alpha = alpha
  return withAlpha.toString({ precision: 4, format: 'oklch' }).replace(/\bnone\b/g, '0')
}

function buildModule(): string {
  const radixMap = radix as unknown as Record<string, Record<string, string>>
  const lines: string[] = ['@theme {']

  for (const name of SCALE_NAMES) {
    const light = radixMap[`${name}P3`]
    const dark = radixMap[`${name}DarkP3`]
    const lightA = radixMap[`${name}P3A`]
    const darkA = radixMap[`${name}DarkP3A`]
    for (let i = 1; i <= 12; i++) {
      const prop = `${name}${i}`
      const lightVal = light?.[prop]
      const darkVal = dark?.[prop]
      if (lightVal && darkVal) {
        lines.push(`  --color-${name}-${i}: light-dark(${toOklchStr(lightVal)}, ${toOklchStr(darkVal)});`)
      }
      const propA = `${name}A${i}`
      const lightValA = lightA?.[propA]
      const darkValA = darkA?.[propA]
      if (lightValA && darkValA) {
        lines.push(`  --color-${name}-a${i}: light-dark(${toOklchAlphaStr(lightValA)}, ${toOklchAlphaStr(darkValA)});`)
      }
    }
  }

  // white / black 无明暗变体（单套 -a{i}，与 31 scales 命名统一；源 P3A 以与别处精度一致）
  for (const mono of ['white', 'black'] as const) {
    const scale = radixMap[`${mono}P3A`]
    for (let i = 1; i <= 12; i++) {
      const val = scale?.[`${mono}A${i}`]
      if (val) {
        lines.push(`  --color-${mono}-a${i}: ${toOklchAlphaStr(val)};`)
      }
    }
  }

  lines.push('}')
  return `${BANNER}\n${lines.join('\n')}\n`
}

async function main(): Promise<void> {
  await writeFile(COLORS_CSS_PATH, buildModule())
  logger.success('已完成 colors.gen.css 生成。')
}

void main()
