import { splitWords } from './words.ts'

/**
 * 将任意命名风格转换为 snake_case（全小写、下划线连接）。
 *
 * 复用共享分词函数 {@link splitWords} 提取词段，按下划线 `_` 连接并统一转为小写。
 * Emoji / 图形化字符按原样参与拼接（不受大小写转换影响）。
 * 需要全大写形式（UPPER_SNAKE_CASE）请使用 {@link constantCase}。
 *
 * @param input - 待转换的字符串。
 * @returns snake_case 字符串；空串返回空串。
 *
 * @example
 * ```ts
 * snakeCase('backgroundColor')  // 'background_color'
 * snakeCase('HTTPResponse')     // 'http_response'
 * snakeCase('🚀RocketLaunch')   // '🚀_rocket_launch'
 * ```
 */
export function snakeCase(input: string): string {
  const words = splitWords(input)

  return words.map((word) => word.toLowerCase()).join('_')
}
