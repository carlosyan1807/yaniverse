import { splitWords } from './words.ts'

/**
 * 将 camelCase / PascalCase / snake_case 等任意命名风格转换为 kebab-case。
 *
 * 复用共享分词函数 {@link splitWords} 提取词段，统一按连字符 `-` 连接并转为小写。
 * 连续大写（如缩写 `HTTP`）会被视为一个词段，避免产生多余连字符。
 * Emoji / 图形化字符按原样参与拼接（其大小写转换不改变形态）。
 *
 * @param input - 待转换的字符串。
 * @returns 全小写的 kebab-case 字符串；空串返回空串。
 *
 * @example
 * ```ts
 * kebabCase('surfaceMuted')   // 'surface-muted'
 * kebabCase('textDim')        // 'text-dim'
 * kebabCase('HTTPResponse')   // 'http-response'
 * kebabCase('already-kebab')  // 'already-kebab'
 * kebabCase('🚀RocketLaunch') // '🚀-rocket-launch'
 * ```
 */
export function kebabCase(input: string): string {
  const words = splitWords(input)

  return words.map((word) => word.toLowerCase()).join('-')
}
