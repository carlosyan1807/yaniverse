import { computeAlphaColor } from './alpha.ts'
import {
  DEFAULT_BACKGROUND_DARK,
  DEFAULT_BACKGROUND_LIGHT,
  DEFAULT_TINT_STRENGTH,
  FALLBACK_CSS_COLOR,
  SEMANTIC_STEP_MAP,
} from './config.ts'
import { computeTextColor, generateThemeScales, resolveScaleWithSolid, tintScale, toOklchString } from './theme.ts'
import type {
  Appearance,
  ColorsOutput,
  CSSSelectors,
  CSSVariablesOutput,
  OklchTuple,
  PaletteConfig,
  ResolvedPaletteConfig,
  SemanticStepMap,
} from './types.ts'
import { formatOklchAlpha, kebab } from './utils.ts'

/**
 * 从 PaletteConfig + appearance 派生完整 ResolvedPaletteConfig。
 *
 * @param palette - 共享色板配置（不含 appearance）
 * @param appearance - 明暗模式
 * @returns 所有可选字段已 resolve 的完整配置
 *
 * @example
 * resolvePaletteConfig({ brand: 'violet', neutral: 'mauve' }, 'light')
 */
export function resolvePaletteConfig(palette: PaletteConfig, appearance: Appearance): ResolvedPaletteConfig {
  return {
    brand: palette.brand,
    neutral: palette.neutral,
    appearance,
    background:
      appearance === 'light'
        ? (palette.backgroundLight ?? DEFAULT_BACKGROUND_LIGHT)
        : (palette.backgroundDark ?? DEFAULT_BACKGROUND_DARK),
    tinted: palette.tinted ?? false,
    tintStrength: palette.tintStrength ?? DEFAULT_TINT_STRENGTH,
    semanticMap: palette.semanticMap ?? SEMANTIC_STEP_MAP,
    ...(palette.statusColors !== undefined && { statusColors: palette.statusColors }),
    ...(palette.customRoles !== undefined && { customRoles: palette.customRoles }),
  }
}

/**
 * 将某个色阶按语义步骤映射展开为一组角色（如 primary、status 色）。
 *
 * @param scale - 已按 appearance 解析的 12 阶色阶（含 solid 步骤）
 * @param contrast - solid 步骤的对比前景色
 * @param name - 角色前缀（如 'primary'、'info'）
 * @param semanticMap - 语义步骤名 → 色阶索引（1 起）
 * @param roles - 输出字典（可复用）
 * @param roleTuples - 输出元组列表（用于派生 alpha 变体）
 * @param suffixes - 语义步骤名 → 角色后缀覆盖（如将 solidHover 命名为 'hover'）
 */
function emitRoleScale(
  scale: OklchTuple[],
  contrast: OklchTuple,
  name: string,
  semanticMap: SemanticStepMap,
  roles: Record<string, string>,
  roleTuples: { name: string; tuple: OklchTuple }[],
  suffixes: Record<string, string> = {},
): void {
  for (const [token, step] of Object.entries(semanticMap)) {
    const idx = step - 1
    const tuple = scale[idx] ?? scale[0]
    if (tuple) {
      const varName = token === 'solid' ? name : `${name}-${suffixes[token] ?? kebab(token)}`
      roles[varName] = toOklchString(tuple)
      roleTuples.push({ name: varName, tuple })
    }
  }
  roles[`on-${name}`] = toOklchString(contrast)
  roleTuples.push({ name: `on-${name}`, tuple: contrast })
}

/**
 * 一站式颜色配置 → 完整的 CSS 变量集合。
 * 所有输出的 token 均附带 `-a` alpha 透明变体。
 *
 * @param config - 已 resolve 的色板配置
 * @returns roles（逻辑名 → oklch 值）、themeTokens（Tailwind @theme 映射）、raw 元组
 */
export function buildColors(config: ResolvedPaletteConfig): ColorsOutput {
  const appearance: Appearance = config.appearance

  const {
    brandScale,
    brandContrast,
    neutralScale,
    background: bgTuple,
  } = generateThemeScales(config.brand, config.neutral, config.background, appearance)

  const effectiveNeutral = config.tinted ? tintScale(neutralScale, brandScale, config.tintStrength) : neutralScale

  const roles: Record<string, string> = {}
  const roleTuples: { name: string; tuple: OklchTuple }[] = []

  for (const [name, step] of Object.entries(config.semanticMap)) {
    const idx = step - 1
    // 中性 solid 槽裸名 `neutral`（11 阶系保留语义名）：`solid` 裸名与 Tailwind
    // border/outline/decoration/divide 的 style 关键字冲突（`border-solid` 双重发射
    // style + color，且 twMerge 把它归入 style 组）；与 emitRoleScale 的裸 family 名同构。
    const varName = name === 'solid' ? 'neutral' : name === 'solidHover' ? 'neutral-hover' : kebab(name)
    const tuple = effectiveNeutral[idx] ?? effectiveNeutral[0]
    roles[varName] = tuple ? toOklchString(tuple) : FALLBACK_CSS_COLOR
    if (tuple) roleTuples.push({ name: varName, tuple })
  }

  const neutralSolidTuple = effectiveNeutral[8] ?? effectiveNeutral[0]
  if (neutralSolidTuple) {
    const onSolidTuple = computeTextColor(neutralSolidTuple)
    roles['on-neutral'] = toOklchString(onSolidTuple)
    roleTuples.push({ name: 'on-neutral', tuple: onSolidTuple })
  }

  emitRoleScale(brandScale, brandContrast, 'primary', config.semanticMap, roles, roleTuples, { solidHover: 'hover' })

  if (config.statusColors) {
    for (const [statusName, colorValue] of Object.entries(config.statusColors)) {
      if (!colorValue) continue
      const { scale: statusScale, contrast } = resolveScaleWithSolid(colorValue, appearance, bgTuple)
      emitRoleScale(statusScale, contrast, statusName, config.semanticMap, roles, roleTuples, {
        solidHover: 'hover',
      })
    }
  }

  if (config.customRoles) {
    for (const [roleName, roleCfg] of Object.entries(config.customRoles)) {
      const { scale: roleScale, contrast: roleContrast } = resolveScaleWithSolid(roleCfg.color, appearance, bgTuple)
      const tokens = roleCfg.tokens ?? Object.keys(config.semanticMap)
      for (const token of tokens) {
        const step = config.semanticMap[token]
        if (step === undefined) continue
        const idx = step - 1
        const tuple = roleScale[idx] ?? roleScale[0]
        if (tuple) {
          const varName = token === 'solid' ? roleName : `${roleName}-${kebab(token)}`
          roles[varName] = toOklchString(tuple)
          roleTuples.push({ name: varName, tuple })
        }
      }
      if (tokens.includes('solid')) {
        roles[`on-${roleName}`] = toOklchString(roleContrast)
        roleTuples.push({ name: `on-${roleName}`, tuple: roleContrast })
      }
    }
  }

  for (const { name, tuple } of roleTuples) {
    const { tuple: alphaTuple, alpha } = computeAlphaColor(tuple, bgTuple)
    roles[`${name}-a`] = formatOklchAlpha(alphaTuple, alpha)
  }

  const themeTokens: Record<string, string> = {}
  for (const roleName of Object.keys(roles)) {
    themeTokens[`--color-${roleName}`] = `var(--${roleName})`
  }

  return {
    roles,
    themeTokens,
    raw: {
      brand: brandScale,
      neutral: neutralScale,
      background: bgTuple,
      brandContrast,
    },
  }
}

function declarationsBlock(vars: Record<string, string>, varPrefix: string): string {
  return Object.entries(vars)
    .map(([k, v]) => `  --${varPrefix}${k}: ${v};`)
    .join('\n')
}

function themeInlineBlock(tokens: Record<string, string>, varPrefix: string): string {
  const lines = Object.entries(tokens).map(([k, v]) => {
    const prefixed = varPrefix ? v.replace('var(--', `var(--${varPrefix}`) : v
    return `  ${k}: ${prefixed};`
  })
  return `@theme inline {\n${lines.join('\n')}\n}`
}

export function buildCSSVariables(
  lightConfig: ResolvedPaletteConfig,
  darkConfig: ResolvedPaletteConfig,
  variablePrefix = '',
): CSSVariablesOutput {
  const lightOutput = buildColors(lightConfig)
  const darkOutput = buildColors(darkConfig)

  const varPrefix = variablePrefix ? `${variablePrefix}-` : ''
  const lightBlock = declarationsBlock(lightOutput.roles, varPrefix)
  const darkBlock = declarationsBlock(darkOutput.roles, varPrefix)

  const themeInline = themeInlineBlock(lightOutput.themeTokens, varPrefix)

  return {
    light: lightBlock,
    dark: darkBlock,
    themeInline,
  }
}

function deriveCustomVariantDark(darkSelector: string): string {
  const sel = darkSelector.trim()
  return `&:where(${sel}, ${sel} *)`
}

/** 从 PaletteConfig 生成完整 CSS（自动派生 light/dark）。 */
export function buildCSSPalette(palette: PaletteConfig, selectors: CSSSelectors): string {
  const light = resolvePaletteConfig(palette, 'light')
  const dark = resolvePaletteConfig(palette, 'dark')
  return buildCSS(light, dark, selectors)
}

export function buildCSS(
  lightConfig: ResolvedPaletteConfig,
  darkConfig: ResolvedPaletteConfig,
  selectors: CSSSelectors,
): string {
  const vars = buildCSSVariables(lightConfig, darkConfig, selectors.variablePrefix ?? '')
  const parts: string[] = []

  const cvDark = selectors.customVariantDark ?? deriveCustomVariantDark(selectors.dark)
  if (cvDark !== false) {
    parts.push(`@custom-variant dark (${cvDark});`)
  }

  parts.push(`${selectors.light} {\n${vars.light}\n}`)
  parts.push(`${selectors.dark} {\n${vars.dark}\n}`)

  if (selectors.emitColorScheme) {
    parts.push(`${selectors.light} { color-scheme: light; }`)
    parts.push(`${selectors.dark} { color-scheme: dark; }`)
  }

  parts.push(vars.themeInline)

  return `${parts.join('\n\n')}\n`
}
