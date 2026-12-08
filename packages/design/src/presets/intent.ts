/**
 * 语义意图键集合，对应组件 recipe 中的 `intent` variant 轴。
 *
 * 取值以 chip 现有命名为基准（`neutral`/`primary`/`info`/`success`/`warning`/`danger`），
 * badge/avatar 等组件的语义轴须统一归并到此集合后再使用本模块的色值 map。
 */
export type Intent = 'neutral' | 'primary' | 'info' | 'success' | 'warning' | 'danger'

/**
 * 实心变体：实心底色 + 反色文字。
 *
 * 中性键 `neutral` 使用通用语义 token（`bg-neutral text-on-neutral`），
 * 其余键使用 `<role>` + `on-<role>` 配对，由 `emitRoleScale` 展开规则保证命名一致。
 */
export const solid = {
  neutral: 'bg-neutral text-on-neutral',
  primary: 'bg-primary text-on-primary',
  info: 'bg-info text-on-info',
  success: 'bg-success text-on-success',
  warning: 'bg-warning text-on-warning',
  danger: 'bg-danger text-on-danger',
} as const satisfies Record<Intent, string>

/**
 * 柔和变体：浅色底 + 同色文字。
 *
 * 中性键 `neutral` 使用 `bg-ui text-ink-dim`（dim 系 11 阶，比 solid 9 阶更亮，
 * 与浅底对比更足），其余键使用 `<role>-ui` + `<role>-ink-dim` 配对。
 */
export const subtle = {
  neutral: 'bg-ui text-ink-dim',
  primary: 'bg-primary-ui text-primary-ink-dim',
  info: 'bg-info-ui text-info-ink-dim',
  success: 'bg-success-ui text-success-ink-dim',
  warning: 'bg-warning-ui text-warning-ink-dim',
  danger: 'bg-danger-ui text-danger-ink-dim',
} as const satisfies Record<Intent, string>

/**
 * 描边变体：同色边框 + canvas 最淡底 + 同色文字。
 *
 * 透明底在背景图/渐变场景可读性不足，以 canvas 最低档兜底（与页面底同色，日常零视觉差）；
 * `ghost` 是唯一的透明档。中性键 `neutral` 使用 `border-seam bg-canvas text-ink-dim`，
 * 其余键使用 `border-<role>-seam` + `bg-<role>-canvas` + `text-<role>-ink-dim` 配对。
 */
export const outline = {
  neutral: 'border-seam bg-canvas text-ink-dim',
  primary: 'border-primary-seam bg-primary-canvas text-primary-ink-dim',
  info: 'border-info-seam bg-info-canvas text-info-ink-dim',
  success: 'border-success-seam bg-success-canvas text-success-ink-dim',
  warning: 'border-warning-seam bg-warning-canvas text-warning-ink-dim',
  danger: 'border-danger-seam bg-danger-canvas text-danger-ink-dim',
} as const satisfies Record<Intent, string>

/**
 * 幽灵变体：透明底 + 同色文字（无边框、无底色）。
 *
 * hover 底 + 字都变（见 `ghostInteraction`）：透明起手，hover 上同意图
 * ui 底 + ink 字加深——去边框版 outline 手感（底比 outline 提亮一阶）。
 * 常态保持透明。
 *
 * 中性键 `neutral` 使用 `text-ink-dim`，其余键使用 `text-<role>-ink-dim`。
 */
export const ghost = {
  neutral: 'bg-transparent text-ink-dim',
  primary: 'bg-transparent text-primary-ink-dim',
  info: 'bg-transparent text-info-ink-dim',
  success: 'bg-transparent text-success-ink-dim',
  warning: 'bg-transparent text-warning-ink-dim',
  danger: 'bg-transparent text-danger-ink-dim',
} as const satisfies Record<Intent, string>

/**
 * 纯文字变体：全程透明，只变字色（老 ghost 行为）。
 *
 * 与 `link` 的区分：`link` 是品牌色 `text-* → hover:text-*-hover`（10 阶 hover
 * 色，导航身份）；`text` 是中性 `ink-dim → ink`（11→12 阶，高密度/嵌入式静音档，
 * 如表格行内操作）。hover 行为见 `textInteraction`。
 */
export const text = {
  neutral: 'bg-transparent text-ink-dim',
  primary: 'bg-transparent text-primary-ink-dim',
  info: 'bg-transparent text-info-ink-dim',
  success: 'bg-transparent text-success-ink-dim',
  warning: 'bg-transparent text-warning-ink-dim',
  danger: 'bg-transparent text-danger-ink-dim',
} as const satisfies Record<Intent, string>

/**
 * 链接变体：透明底 + 同色文字 + hover 加深。
 *
 * hover 写进 base 是豁免而非破例：link 系 recipe（linkRecipe）是纯交互组件，
 * 不存在 badge 那样的静态复用者，hover 变色是其身份标识。
 * `neutral` 暂无消费（linkRecipe 无 neutral 档），为 map 同构保留。
 */
export const link = {
  neutral: 'text-neutral hover:text-neutral-hover',
  primary: 'text-primary hover:text-primary-hover',
  info: 'text-info hover:text-info-hover',
  success: 'text-success hover:text-success-hover',
  warning: 'text-warning hover:text-warning-hover',
  danger: 'text-danger hover:text-danger-hover',
} as const satisfies Record<Intent, string>

/**
 * 复合变体：subtle 浅底 + outline 同色边框。
 *
 * 行业先例：Radix Themes `surface`（`"solid" | "soft" | "surface" | "outline"`，
 * surface 即 soft 底 + 边框），复合形态的行业命名坐标。
 */
export const surface = {
  neutral: [outline.neutral, subtle.neutral],
  primary: [outline.primary, subtle.primary],
  info: [outline.info, subtle.info],
  success: [outline.success, subtle.success],
  warning: [outline.warning, subtle.warning],
  danger: [outline.danger, subtle.danger],
} as const satisfies Record<Intent, string[]>

/**
 * 交互态平行 map：hover-only。
 *
 * base 与 interaction 分离：badge/chip/callout 等静态消费者只引 base，
 * 交互组件（button）才叠 interaction。active 不进 map——色阶 12 步已满
 * （9 实色 / 10 hover / 11-12 前景），press 由形变承担
 * （button base 的 `motion-safe:active:scale-*`）。
 */
export const solidInteraction = {
  neutral: 'hover:bg-neutral-hover',
  primary: 'hover:bg-primary-hover',
  info: 'hover:bg-info-hover',
  success: 'hover:bg-success-hover',
  warning: 'hover:bg-warning-hover',
  danger: 'hover:bg-danger-hover',
} as const satisfies Record<Intent, string>

export const subtleInteraction = {
  neutral: 'hover:bg-ui-hover',
  primary: 'hover:bg-primary-ui-hover',
  info: 'hover:bg-info-ui-hover',
  success: 'hover:bg-success-ui-hover',
  warning: 'hover:bg-warning-ui-hover',
  danger: 'hover:bg-danger-ui-hover',
} as const satisfies Record<Intent, string>

export const outlineInteraction = {
  neutral: 'hover:bg-surface',
  primary: 'hover:bg-primary-surface',
  info: 'hover:bg-info-surface',
  success: 'hover:bg-success-surface',
  warning: 'hover:bg-warning-surface',
  danger: 'hover:bg-danger-surface',
} as const satisfies Record<Intent, string>

export const ghostInteraction = {
  // 底色按意图分（比 outlineInteraction 提亮一阶：ui 系 vs surface，ghost 无边框需更亮的底才有反馈）；
  // `-ink` 是悬停加深（ink 系 12 阶正文色），不是 dim 系静态字色——交互才进 `-ink`
  neutral: 'hover:bg-ui hover:text-ink',
  primary: 'hover:bg-primary-ui hover:text-primary-ink',
  info: 'hover:bg-info-ui hover:text-info-ink',
  success: 'hover:bg-success-ui hover:text-success-ink',
  warning: 'hover:bg-warning-ui hover:text-warning-ink',
  danger: 'hover:bg-danger-ui hover:text-danger-ink',
} as const satisfies Record<Intent, string>

/**
 * 纯文字交互态：只变字色，无背景变化（老 ghostInteraction 原样）。
 */
export const textInteraction = {
  neutral: 'hover:text-ink',
  primary: 'hover:text-primary-ink',
  info: 'hover:text-info-ink',
  success: 'hover:text-success-ink',
  warning: 'hover:text-warning-ink',
  danger: 'hover:text-danger-ink',
} as const satisfies Record<Intent, string>

// surface hover 与 subtle 同值（button 现状即如此），ref 复用；分化时再拆。
export const surfaceInteraction = subtleInteraction

/**
 * 选中态三件套：`not-data-[state=unchecked]` 下的边框 + 背景 + 内部图标色。
 *
 * 色彩落在 control 视觉元素（勾号/圆点/内部图标）上，`text-on-<role>` 是
 * 图标色而非文字前景色；label 文字始终使用正常前景色，不引用本 map。
 *
 * 边框用 not-unchecked 而非 checked：checkbox 半选态（indeterminate）边框与
 * 选中同值；radio / switch 只有两态，not-unchecked 与 checked 等价，行为不变。
 *
 * 交互态是例外收口：本 map 是唯一带状态前缀的共享抽象（checkbox / switch /
 * radio-group 三者逐字同构），其余 hover / focus / on 等交互态一律留在组件内。
 */
export const checked = {
  neutral:
    'not-data-[state=unchecked]:border-neutral data-[state=checked]:bg-neutral data-[state=checked]:text-on-neutral data-[state=unchecked]:border-seam',
  primary:
    'not-data-[state=unchecked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-on-primary data-[state=unchecked]:border-primary-seam',
  info: 'not-data-[state=unchecked]:border-info data-[state=checked]:bg-info data-[state=checked]:text-on-info data-[state=unchecked]:border-info-seam',
  success:
    'not-data-[state=unchecked]:border-success data-[state=checked]:bg-success data-[state=checked]:text-on-success data-[state=unchecked]:border-success-seam',
  warning:
    'not-data-[state=unchecked]:border-warning data-[state=checked]:bg-warning data-[state=checked]:text-on-warning data-[state=unchecked]:border-warning-seam',
  danger:
    'not-data-[state=unchecked]:border-danger data-[state=checked]:bg-danger data-[state=checked]:text-on-danger data-[state=unchecked]:border-danger-seam',
} as const satisfies Record<Intent, string>
