/**
 * 将字符串首字符大写、其余转小写（lodash 风格）。
 *
 * 与分词类函数不同，本函数**不按词段处理**，仅对整串的首字符做 `toUpperCase`、
 * 其余做 `toLowerCase`。词边界（camelCase 等）会被一并小写化。
 * Emoji / 图形化字符作为首字符时保持原样（其大小写转换不改变形态）。
 *
 * @param input - 待转换的字符串。
 * @returns 首字符大写、其余小写的字符串；空串返回空串。
 *
 * @example
 * ```ts
 * capitalize('hello')        // 'Hello'
 * capitalize('hELLO')        // 'Hello'
 * capitalize('helloWorld')   // 'Helloworld'
 * capitalize('🚀rocket')     // '🚀rocket'
 * ```
 */
export function capitalize(input: string): string {
  if (input.length === 0) return ''

  return input.charAt(0).toUpperCase() + input.slice(1).toLowerCase()
}
