/**
 * 单个 prop 的归一化：TypeDoc 反射路径与 TypeScript fallback 共用这一处规则。
 */

import { isHiddenProp, isUtilityProp } from '../../src/catalog/constants.ts'
import type { ComponentProp, ComponentPropOrigin } from '../../src/catalog/types.ts'

export type SourceClassifier = (fileName: string) => ComponentPropOrigin | undefined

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

export function sortComponentProps(props: ComponentProp[]): ComponentProp[] {
  return props.sort((a, b) => a.name.localeCompare(b.name, 'en'))
}
