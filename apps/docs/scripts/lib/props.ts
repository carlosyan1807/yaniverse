/**
 * 接口 → props 清单。
 *
 * 数据层只落「组件自己的 props」：`className` 一类通用件由 `constants.ts` 的
 * `HIDDEN_PROPS` 排除；`asChild` / `classNames` / `styles` 等 `UTILITY_PROPS` 进数据
 * 但描述留空（横切面文案由渲染层从 i18n 取，overrides 覆盖时才落值）；变体轴不在这里
 * 落盘——轴的事实归 `variants` 段，props 表在渲染层把轴合成进来（读者视角它们都是 props）。
 */

import { isHiddenProp, isUtilityProp } from '../../src/catalog/constants.ts'
import type { ComponentProp, ComponentPropOrigin } from '../../src/catalog/types.ts'
import { typeToString } from './type-to-string.ts'
import { findInterface, isOwnApi, readComment } from './typedoc.ts'

/**
 * 声明来源：`isOwnApi` 过滤后只剩三类文件——`packages/react/src` 是自有，
 * `@ark-ui` / `@zag-js` 是上游件。标的是「声明位置」，不是语义归属。
 */
function originOf(fileName: string): ComponentPropOrigin {
  if (fileName.includes('@ark-ui')) return 'ark'
  if (fileName.includes('@zag-js')) return 'zag'
  return 'own'
}

/**
 * 接口 → props 清单（不含变体轴，轴走 recipe 的 `variants` 提取）。
 */
export function extractProps(modName: string, interfaceName: string): ComponentProp[] {
  const iface = findInterface(modName, interfaceName)
  const props: ComponentProp[] = []
  for (const prop of iface.children ?? []) {
    if (isHiddenProp(prop.name)) continue
    // 非自有 API 面（DOM/React 标准透传属性）不落盘：读者不需要在组件页上看第二遍
    const source = prop.sources?.[0]?.fileName ?? ''
    if (!isOwnApi(source)) continue
    const { description, deprecated, since, default: defaultValue } = readComment(prop)
    props.push({
      name: prop.name,
      origin: originOf(source),
      type: typeToString(prop.type),
      optional: prop.flags?.isOptional ?? false,
      ...(defaultValue !== undefined ? { defaultValue } : {}),
      // 通用 prop（asChild/classNames/styles）的文案是横切面文案，不落组件数据：
      // 渲染层默认取 i18n 通用文案，overrides 覆盖时才有值。
      description: isUtilityProp(prop.name) ? '' : description,
      ...(since ? { since } : {}),
      ...(deprecated ? { deprecated } : {}),
    })
  }
  // typedoc 的 source-order 跨次生成偶有漂移，gen 侧按名字定序保证 diff 干净。
  // 显式传 locale：不依赖宿主 ICU 默认值，跨机器产物一致。
  props.sort((a, b) => a.name.localeCompare(b.name, 'en'))
  return props
}
