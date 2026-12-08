/**
 * 字符串分词共享内核。
 *
 * 所有 case 转换函数（kebab / camel / pascal / snake / constant）都复用这里的 `splitWords`
 * 与共享正则，保证分词行为（含 Unicode 与 Emoji 处理）在整个模块内一致。
 *
 * 设计目标：
 * - 遵循 Unicode 联盟大小写属性（`\p{Lu}` / `\p{Ll}`），而非仅 ASCII `[A-Z]`/`[a-z]`。
 * - 支持图形化字符与 Emoji（`\p{Extended_Pictographic}` 及其变体选择符 `\uFE0F`、
 *   零宽连接符 `\u200D` 组合序列），避免 Emoji 被错误拆散。
 * - 先按通用分隔符（空格 / 连字符 / 下划线 / 点 / 反斜杠）归一化，再提取词段，
 *   词段保留原始大小写，由具体 case 函数决定后续大小写转换。
 */

import { isString } from '../predicate/index.ts'

/** 通用分隔符：空白、连字符、下划线、点、反斜杠。 */
const SEPARATOR = /[\s_\-./\\]+/gu

/**
 * 词段匹配模式（Unicode 模式 `u`）：
 * 1. 连续大写后跟「大写+小写 / 数字 / 结尾」——把 `HTTP` 从 `HTTPResponse` 中整体切出。
 * 2. 可选首大写 + 连续小写——普通词 `parse` / `Response`。
 * 3. 无大小写区分的字母（汉字 / 假名 / 谚文等 `\p{Lo}`）整段成词——
 *    其大小写转换是 no-op，case 函数因此对 CJK 输入原样返回（而非丢空）。
 * 4. 连续数字。
 * 5. 落单的单个大写字母。
 * 6. Emoji / 图形化字符（基础字符一个或多个，后跟可选的变体选择符 `\uFE0F` /
 *    零宽连接符 `\u200D` + 基础字符组合序列，确保组合 Emoji 不被拆散）。
 */
const WORD_PATTERN =
  /[\p{Lu}]{2,}(?=[\p{Lu}][\p{Ll}]|\p{N}|$)|[\p{Lu}]?[\p{Ll}]+|\p{Lo}+|\p{N}+|[\p{Lu}]|[\p{Extended_Pictographic}]+(?:[\uFE0F\u200D][\p{Extended_Pictographic}]*)*/gu

/**
 * 将任意命名风格字符串切分为词段数组（保留原始大小写 / Emoji / CJK 原样）。
 *
 * @param input - 待分词的字符串（camelCase / PascalCase / snake_case / kebab-case / 混合 / 含 Emoji 或 CJK 等）。
 * @returns 词段数组；空串或仅含分隔符时返回空数组。
 *
 * @example
 * ```ts
 * splitWords('backgroundColor')        // ['background', 'Color']
 * splitWords('HTTPResponse')           // ['HTTP', 'Response']
 * splitWords('some-text_here')         // ['some', 'text', 'here']
 * splitWords('🚀RocketLaunch')         // ['🚀', 'Rocket', 'Launch']
 * splitWords('背景色')                  // ['背景色']（`\p{Lo}` 无大小写，整段成词）
 * ```
 */
export function splitWords(input: string): string[] {
  if (!isString(input)) return []

  const normalized = input.replace(SEPARATOR, ' ')
  const matches = normalized.match(WORD_PATTERN)
  return matches ?? []
}
