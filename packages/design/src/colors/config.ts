import type {
  CSSSelectors,
  NeutralScaleName,
  PaletteConfig,
  ScaleName,
  SemanticStepMap,
  VividScaleName,
} from './types.ts'

export const NEUTRAL_SCALE_NAMES = [
  'gray',
  'mauve',
  'slate',
  'sage',
  'olive',
  'sand',
] as const satisfies readonly NeutralScaleName[]

export const VIVID_SCALE_NAMES = [
  'amber',
  'blue',
  'bronze',
  'brown',
  'crimson',
  'cyan',
  'gold',
  'grass',
  'green',
  'indigo',
  'iris',
  'jade',
  'lime',
  'mint',
  'orange',
  'pink',
  'plum',
  'purple',
  'red',
  'ruby',
  'sky',
  'teal',
  'tomato',
  'violet',
  'yellow',
] as const satisfies readonly VividScaleName[]

export const SCALE_NAMES = [...NEUTRAL_SCALE_NAMES, ...VIVID_SCALE_NAMES] as const satisfies readonly ScaleName[]

/**
 * 编译期双向对齐断言：types.ts 的 union 与本文件的 const 数组互为镜像。
 * 缺漏或多余任一侧都会在「赋值给 _alignCheck*」处报 TS 错误。
 */
type _AlignNeutral1 = (typeof NEUTRAL_SCALE_NAMES)[number] extends NeutralScaleName ? true : never
type _AlignNeutral2 = NeutralScaleName extends (typeof NEUTRAL_SCALE_NAMES)[number] ? true : never
type _AlignVivid1 = (typeof VIVID_SCALE_NAMES)[number] extends VividScaleName ? true : never
type _AlignVivid2 = VividScaleName extends (typeof VIVID_SCALE_NAMES)[number] ? true : never
type _AlignAll1 = (typeof SCALE_NAMES)[number] extends ScaleName ? true : never
type _AlignAll2 = ScaleName extends (typeof SCALE_NAMES)[number] ? true : never
const _alignCheckNeutral1: _AlignNeutral1 = true
const _alignCheckNeutral2: _AlignNeutral2 = true
const _alignCheckVivid1: _AlignVivid1 = true
const _alignCheckVivid2: _AlignVivid2 = true
const _alignCheckAll1: _AlignAll1 = true
const _alignCheckAll2: _AlignAll2 = true
void [_alignCheckNeutral1, _alignCheckNeutral2, _alignCheckVivid1, _alignCheckVivid2, _alignCheckAll1, _alignCheckAll2]

export const SEMANTIC_STEP_MAP: SemanticStepMap = {
  canvas: 1,
  surface: 2,
  ui: 3,
  uiHover: 4,
  uiActive: 5,
  seam: 6,
  edge: 7,
  edgeHover: 8,
  solid: 9,
  solidHover: 10,
  inkDim: 11,
  ink: 12,
}

export const DEFAULT_TINT_STRENGTH = 0.15

export const DEFAULT_BACKGROUND_LIGHT = '#ffffff'
export const DEFAULT_BACKGROUND_DARK = '#111111'

/** 色板元组缺失时的 CSS 回退值 */
export const FALLBACK_CSS_COLOR = 'oklch(0% 0 0)'

export const DEFAULT_PALETTE_CONFIG: PaletteConfig = {
  brand: 'violet',
  neutral: 'mauve',
  tinted: false,
  backgroundLight: DEFAULT_BACKGROUND_LIGHT,
  backgroundDark: DEFAULT_BACKGROUND_DARK,
  statusColors: {
    info: '#3b82f6',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
  },
}

export const DEFAULT_SELECTORS: CSSSelectors = {
  light: ':root, [data-appearance=light]',
  dark: '[data-appearance=dark]',
  emitColorScheme: true,
}
