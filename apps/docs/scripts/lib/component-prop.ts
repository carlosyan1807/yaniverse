/**
 * 单个 prop 的归一化：TypeDoc 反射路径与 TypeScript fallback 共用这一处规则。
 */

import { isHiddenProp, isUtilityProp } from '../../src/catalog/constants.ts'
import type { ComponentProp, ComponentPropOrigin } from '../../src/catalog/types.ts'

export type SourceClassifier = (fileName: string) => ComponentPropOrigin | undefined

export class ComponentPropContractError extends Error {}

export interface ComponentPropFact {
  name: string
  origin: ComponentPropOrigin
  type: string
  optional: boolean
  description: string
  defaultValue?: string
  since?: string
  deprecated?: string
}

export function createComponentProp(fact: ComponentPropFact): ComponentProp | undefined {
  if (isHiddenProp(fact.name)) return undefined
  return {
    name: fact.name,
    origin: fact.origin,
    type: fact.type,
    optional: fact.optional,
    ...(fact.defaultValue !== undefined ? { defaultValue: fact.defaultValue } : {}),
    description: isUtilityProp(fact.name) ? '' : fact.description,
    ...(fact.since ? { since: fact.since } : {}),
    ...(fact.deprecated ? { deprecated: fact.deprecated } : {}),
  }
}

/**
 * props 提取契约的最终校验与排序，TypeDoc 主路径和 TS fallback 共用。
 *
 * 输出必须是可展示的 ComponentProp[]：name 非空且唯一，origin 为已知来源，
 * type 为非空展示串，optional 为布尔值，description 为字符串；tag 字段若存在必须是非空字符串。
 * 空数组是合法结果——组件/part 本来没有自有 props 不等于解析失败。
 */
export function finalizeComponentProps(props: readonly ComponentProp[], where: string): ComponentProp[] {
  const sorted = [...props].sort((a, b) => a.name.localeCompare(b.name, 'en'))
  const seen = new Set<string>()
  for (const prop of sorted) {
    if (typeof prop.name !== 'string' || prop.name.trim() === '') {
      throw new ComponentPropContractError(`${where}: prop name 为空`)
    }
    if (seen.has(prop.name)) {
      throw new ComponentPropContractError(`${where}: prop 重复：${prop.name}`)
    }
    seen.add(prop.name)
    if (!['own', 'ark', 'zag'].includes(prop.origin)) {
      throw new ComponentPropContractError(`${where}.${prop.name}: origin 非法：${String(prop.origin)}`)
    }
    if (typeof prop.type !== 'string' || prop.type.trim() === '') {
      throw new ComponentPropContractError(`${where}.${prop.name}: type 为空`)
    }
    if (typeof prop.optional !== 'boolean') {
      throw new ComponentPropContractError(`${where}.${prop.name}: optional 不是布尔值`)
    }
    if (typeof prop.description !== 'string') {
      throw new ComponentPropContractError(`${where}.${prop.name}: description 不是字符串`)
    }
    for (const key of ['defaultValue', 'since', 'deprecated'] as const) {
      const value = prop[key]
      if (value === undefined) continue
      if (typeof value !== 'string' || value.trim() === '') {
        throw new ComponentPropContractError(`${where}.${prop.name}: ${key} 必须是非空字符串`)
      }
    }
  }
  return sorted
}
