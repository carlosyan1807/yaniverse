/**
 * 文本与 union 类型的确定性排序。
 *
 * 产物（`react.gen.json` 的 props/types、timestamps 清单等）必须跨机器、跨分支稳定，
 * 不能依赖 `localeCompare` 的 ICU/locale 行为；统一用码点比较，数字字面量按数值，
 * `undefined` / `null` 置尾。
 */

const NUMERIC_LITERAL = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i

/** 与 locale 无关的码点序比较。 */
export function compareText(left: string, right: string): number {
  return left < right ? -1 : left > right ? 1 : 0
}

function isTailUnionMember(value: string): boolean {
  return value === 'undefined' || value === 'null'
}

function numericLiteralValue(value: string): number | undefined {
  if (!NUMERIC_LITERAL.test(value)) return undefined
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : undefined
}

/**
 * union 成员展示串的比较规则：数字字面量按数值，`undefined`/`null` 置尾，
 * 其余（含字符串字面量、引用类型）按原始展示串的码点序。
 */
export function compareUnionMembers(left: string, right: string): number {
  const leftTail = isTailUnionMember(left)
  const rightTail = isTailUnionMember(right)
  if (leftTail !== rightTail) return leftTail ? 1 : -1

  const leftNumber = numericLiteralValue(left)
  const rightNumber = numericLiteralValue(right)
  if (leftNumber !== undefined && rightNumber !== undefined && leftNumber !== rightNumber) {
    return leftNumber < rightNumber ? -1 : 1
  }

  return compareText(left, right)
}

/** 返回按 `compareUnionMembers` 排序的新数组（不修改入参）。 */
export function sortUnionMembers(members: readonly string[]): string[] {
  return [...members].sort(compareUnionMembers)
}
