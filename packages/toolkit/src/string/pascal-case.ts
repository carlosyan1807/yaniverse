import { capitalize } from './capitalize.ts'
import { splitWords } from './words.ts'

/**
 * 将任意命名风格转换为 PascalCase（大驼峰）。
 *
 * 复用共享分词函数 {@link splitWords} 提取词段：每个词首字母大写、其余小写，直接拼接。
 * Emoji / 图形化字符按原样保留在词首位置。
 *
 * @param input - 待转换的字符串。
 * @returns PascalCase 字符串；空串返回空串。
 *
 * @example
 * ```ts
 * pascalCase('background_color')  // 'BackgroundColor'
 * pascalCase('background-color')  // 'BackgroundColor'
 * pascalCase('HTTPResponse')      // 'HttpResponse'
 * pascalCase('🚀rocketLaunch')    // '🚀RocketLaunch'
 * ```
 */
export function pascalCase(input: string): string {
  const words = splitWords(input)

  return words.map((word) => capitalize(word)).join('')
}
