import { splitWords } from './words.ts'

/**
 * 将任意命名风格转换为 CONSTANT_CASE（全大写、下划线连接，即 UPPER_SNAKE_CASE）。
 *
 * 复用共享分词函数 {@link splitWords} 提取词段，按下划线 `_` 连接并统一转为大写。
 * Emoji / 图形化字符按原样参与拼接（大小写转换不改变其形态）。
 *
 * @param input - 待转换的字符串。
 * @returns CONSTANT_CASE 字符串；空串返回空串。
 *
 * @example
 * ```ts
 * constantCase('backgroundColor')  // 'BACKGROUND_COLOR'
 * constantCase('HTTPResponse')     // 'HTTP_RESPONSE'
 * constantCase('🚀RocketLaunch')   // '🚀_ROCKET_LAUNCH'
 * ```
 */
export function constantCase(input: string): string {
  const words = splitWords(input)

  return words.map((word) => word.toUpperCase()).join('_')
}
