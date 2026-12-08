export type OklchTuple = readonly [number, number, number]

export type Appearance = 'light' | 'dark'

/**
 * 所有可用色板名（24 个 vivid + 6 个 neutral）。
 * 色板数据由 scripts/ 生成并写入 scales-compact.gen.ts，本模块不感知数据来源。
 * 修改时需同步 config.ts 中的 SCALE_NAMES / VIVID_SCALE_NAMES / NEUTRAL_SCALE_NAMES。
 */
export type ScaleName =
  | 'amber'
  | 'blue'
  | 'bronze'
  | 'brown'
  | 'crimson'
  | 'cyan'
  | 'gold'
  | 'grass'
  | 'gray'
  | 'green'
  | 'indigo'
  | 'iris'
  | 'jade'
  | 'lime'
  | 'mauve'
  | 'mint'
  | 'olive'
  | 'orange'
  | 'pink'
  | 'plum'
  | 'purple'
  | 'red'
  | 'ruby'
  | 'sage'
  | 'sand'
  | 'sky'
  | 'slate'
  | 'teal'
  | 'tomato'
  | 'violet'
  | 'yellow'

export type VividScaleName =
  | 'amber'
  | 'blue'
  | 'bronze'
  | 'brown'
  | 'crimson'
  | 'cyan'
  | 'gold'
  | 'grass'
  | 'green'
  | 'indigo'
  | 'iris'
  | 'jade'
  | 'lime'
  | 'mint'
  | 'orange'
  | 'pink'
  | 'plum'
  | 'purple'
  | 'red'
  | 'ruby'
  | 'sky'
  | 'teal'
  | 'tomato'
  | 'violet'
  | 'yellow'

export type NeutralScaleName = 'gray' | 'mauve' | 'slate' | 'sage' | 'olive' | 'sand'

export type BrandColor = VividScaleName | (string & {}) | OklchTuple

export type NeutralColor = NeutralScaleName | (string & {}) | OklchTuple

export type ColorValue = ScaleName | (string & {}) | OklchTuple

/**
 * 语义化角色名。默认 12 个与 Radix 12 色阶一一对应，
 * 但每色阶允许多个别名（如 border 和 edge 同时映射 step 7）。
 * 通过 `(string & {})` 开放扩展，保留默认名的自动补全。
 */
export type SemanticName =
  | 'canvas'
  | 'surface'
  | 'ui'
  | 'uiHover'
  | 'uiActive'
  | 'seam'
  | 'edge'
  | 'edgeHover'
  | 'solid'
  | 'solidHover'
  | 'inkDim'
  | 'ink'
  | (string & {})

/** 语义名 → 色阶步骤（1-12）映射。同一步骤可有多个语义名。 */
export type SemanticStepMap = Record<string, number>

export type StatusColorName = 'info' | 'success' | 'warning' | 'danger'

/**
 * 由 PaletteConfig + Appearance 派生的完整配置（所有可选字段已 resolve）。
 */
export interface ResolvedPaletteConfig {
  brand: ColorValue
  neutral: ColorValue
  appearance: Appearance
  background: ColorValue
  tinted: boolean
  tintStrength: number
  semanticMap: SemanticStepMap
  statusColors?: Partial<Record<StatusColorName, ColorValue>>
  customRoles?: Record<string, { color: ColorValue; tokens?: string[] }>
}

export interface PaletteConfig {
  brand: BrandColor
  neutral: NeutralColor
  tinted?: boolean
  tintStrength?: number
  backgroundLight?: string
  backgroundDark?: string
  /** 自定义语义名 → 色阶步骤映射，默认 SEMANTIC_STEP_MAP */
  semanticMap?: SemanticStepMap
  statusColors?: Partial<Record<StatusColorName, ColorValue>>
  customRoles?: Record<string, { color: ColorValue; tokens?: SemanticName[] }>
}

export interface CSSSelectors {
  light: string
  dark: string
  customVariantDark?: string | false
  emitColorScheme?: boolean
  /** CSS 变量前缀（如 'yv' → --yv-canvas），默认无前缀 */
  variablePrefix?: string
}

export interface ColorsOutput {
  roles: Record<string, string>
  themeTokens: Record<string, string>
  raw: {
    brand: OklchTuple[]
    neutral: OklchTuple[]
    background: OklchTuple
    brandContrast: OklchTuple
  }
}

export interface CSSVariablesOutput {
  light: string
  dark: string
  themeInline: string
}
