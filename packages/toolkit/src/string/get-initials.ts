import { isNonEmptyString } from '../predicate/index.ts'

export interface GetInitialsOptions {
  /**
   * 输入无效（非字符串 / 空白串）或无可用字符时的回退值。
   * @defaultValue `''`
   */
  fallback?: string
  /**
   * 是否将结果转为大写。无大小写区分的字符（CJK / emoji）原样保留。
   * @defaultValue `true`
   */
  uppercase?: boolean
  /**
   * 结果各项之间的分隔符。
   * @defaultValue `''`
   */
  separator?: string
  /**
   * 结果项数上限（首段、末段各计一项），超出时从尾部截断。
   * @defaultValue `2`
   */
  maxLength?: number
  /**
   * emoji 是否参与（emoji 段取该段首个字素簇）。关闭后 emoji 项被过滤。
   * @defaultValue `true`
   */
  includeEmoji?: boolean
}

/** 段边界：空白 / 点 / 下划线 / 连字符 / 斜杠 / 反斜杠。 */
const SEGMENT_SEPARATOR = /[\s._\-/\\]+/u

/**
 * Emoji 判定：图形化字符或区域指示符（国旗）。
 * 不含 keycap 序列（`1️⃣` 的首码点是数字，按数字/符号处理）。
 */
const EMOJI_PATTERN = /^[\p{Extended_Pictographic}\p{Regional_Indicator}]/u

/** 模块级复用：字素簇分段器无状态，构造有一定开销。 */
const graphemeSegmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })

/**
 * 取字符串的首个字素簇。
 *
 * 用 `Intl.Segmenter` 而非下标截取——emoji 组合序列（ZWJ / 变体选择符）、
 * 变音组合符（`e` + U+0301）、国旗、keycap 均可能由多个码点组成，
 * 下标截取会把它们拆散。
 */
function firstGrapheme(text: string): string {
  const [first] = graphemeSegmenter.segment(text)
  return first?.segment ?? ''
}

/**
 * 从名字 / 显示名中提取首字母组合（initials）。
 *
 * 规则：
 * - 按段边界（空白 / `.` / `_` / `-` / `/` / `\`）切段并过滤空段；
 * - 每段取**首个字素簇**——emoji 组合序列、变音组合符、CJK 单字均不被拆散；
 * - 单段取该段首字素（中文名无空格即此形态，天然只取 1 个字）；
 *   多段取「首段 + 末段」的首字素（`John Ronald Doe` → `JD`）；
 * - `uppercase` 对无大小写区分的字符（CJK / emoji）是 no-op；
 * - `maxLength` 按项数截断（首段、末段各计一项）。
 *
 * @param input - 名字 / 显示名；非字符串或空白串返回 `fallback`。
 * @param options - 选项，见 {@link GetInitialsOptions}。
 * @returns 首字母组合；`fallback` 仅用于无效输入，有效输入但无可用字符（如全被 `includeEmoji: false` 过滤）时返回空串。
 *
 * @example
 * ```ts
 * getInitials('John Doe')          // 'JD'
 * getInitials('John Ronald Doe')   // 'JD'
 * getInitials('john_doe')          // 'JD'
 * getInitials('张伟')               // '张'
 * getInitials('张伟 John')          // '张J'
 * getInitials('🚀 Rocket')         // '🚀R'
 * getInitials('Émile Zola')       // 'ÉZ'
 * getInitials('e\u0301mile Zola')  // 'E\u0301Z'（分解形输入保留组合形式，不做 NFC 归一化）
 * getInitials('john doe', { uppercase: false, separator: '.' }) // 'j.d'
 * getInitials('')                  // ''
 * ```
 */
export function getInitials(input: string | null | undefined, options: GetInitialsOptions = {}): string {
  const { fallback = '', uppercase = true, separator = '', maxLength = 2, includeEmoji = true } = options

  if (!isNonEmptyString(input)) return fallback

  const segments = input.split(SEGMENT_SEPARATOR).filter((segment) => isNonEmptyString(segment))
  const first = segments.at(0)
  if (first === undefined) return fallback

  const last = segments.at(-1)
  const picked = segments.length === 1 || last === undefined ? [first] : [first, last]

  const chars = picked.map(firstGrapheme).filter((char) => isNonEmptyString(char))
  const visible = includeEmoji ? chars : chars.filter((char) => !EMOJI_PATTERN.test(char))
  const text = visible.slice(0, Math.max(0, maxLength)).join(separator)

  return uppercase ? text.toUpperCase() : text
}
