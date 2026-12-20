import type { PrimitiveComponent } from '../primitives-registry.ts'
import type { ArkExport } from './ark-dts.ts'
import { isNonRootProviderExport, providerPartKey } from './ark-dts.ts'
import { kebabToPascal } from './strings.ts'

/**
 * 组件公共 part 面：recipe 槽 / Ark 运行时 part / 成员面 / provider 额外件。
 *
 * 纯事实汇总，不做生成与文件探测；primitives 行解析、元素契约校验与 index 管线共用同一份成员面。
 */
export interface ComponentSurface {
  /** recipe slots 键（去 base），Ark 视觉 part 的覆盖基准 */
  recipeParts: string[]
  /** Ark 命名空间全部 part（含 Hidden*，camelCase） */
  allParts: string[]
  /** 非 Hidden* 的视觉 part（需要 recipe 槽） */
  visualParts: string[]
  /** primitives/index 成员面：root/rootProvider + 视觉 part + customParts/providerComponents 扩展 */
  memberParts: string[]
  /** 不在成员面、但属于公共 provider 面的 part（providerComponents 与未映射的 Ark provider 别名） */
  providerExtraParts: string[]
}

export interface ComponentSurfaceInput {
  comp: PrimitiveComponent
  recipe: { slots?: Record<string, unknown> }
  arkNamespace: Record<string, unknown>
  keep: ArkExport[]
  hasRootProvider: boolean
}

export function resolveComponentSurface({
  comp,
  recipe,
  arkNamespace,
  keep,
  hasRootProvider,
}: ComponentSurfaceInput): ComponentSurface {
  const PascalName = kebabToPascal(comp.name)
  const recipeParts = Object.keys(recipe.slots ?? {}).filter((slot) => slot !== 'base')
  const allParts = Object.keys(arkNamespace)
    .filter(
      (key) =>
        key[0] === key.charAt(0).toUpperCase() &&
        key !== 'Context' &&
        !key.endsWith('Context') &&
        key !== 'RootProvider' &&
        !key.endsWith('Provider') &&
        key !== PascalName,
    )
    .map((key) => key.charAt(0).toLowerCase() + key.slice(1))
  const visualParts = allParts.filter((part) => !/hidden(?:Input|Select)$/i.test(part))
  const memberParts = [
    'root',
    ...(hasRootProvider ? ['rootProvider'] : []),
    ...visualParts.filter((part) => part !== 'root' && part !== 'rootProvider'),
  ]
  memberParts.push(...Object.keys(comp.customParts ?? {}).filter((part) => !memberParts.includes(part)))
  memberParts.push(...Object.keys(comp.providerComponents ?? {}).filter((part) => !memberParts.includes(part)))
  const providerExtraParts = [
    ...new Set([
      ...Object.keys(comp.providerComponents ?? {}),
      ...keep
        .filter((entry) => !entry.isType && isNonRootProviderExport(entry))
        .map((entry) => providerPartKey(comp, entry.name))
        .filter((part): part is string => part !== undefined),
    ]),
  ]
  return { recipeParts, allParts, visualParts, memberParts, providerExtraParts }
}
