import { capitalize } from './capitalize.ts'
import { splitWords } from './words.ts'

/**
 * 将任意命名风格转换为 camelCase。
 *
 * 复用共享分词函数 {@link splitWords} 提取词段：首词全小写，后续词首字母大写、其余小写。
 * 连续大写缩写（如 `HTTP`）在后续词中会被正确转为 `Http` 风格（首字母大写、其余小写）。
 * Emoji / 图形化字符按原样保留。
 *
 * @param input - 待转换的字符串。
 * @returns camelCase 字符串；空串返回空串。
 *
 * @example
 * ```ts
 * camelCase('background-color')  // 'backgroundColor'
 * camelCase('Background_color')  // 'backgroundColor'
 * camelCase('HTTPResponse')      // 'httpResponse'
 * camelCase('🚀RocketLaunch')    // '🚀RocketLaunch'
 * ```
 */
export function camelCase(input: string): string {
  const words = splitWords(input)

  return words.map((word, index) => (index === 0 ? word.toLowerCase() : capitalize(word))).join('')
}
