/**
 * 接口 → props 清单。
 *
 * 过滤与排序都在这里定：`className` 不进表、变体轴只进 Root、非自有声明面（DOM/React）
 * 不落盘、轴按 recipe 声明序置顶。
 */

import type { ComponentProp, ComponentVariantAxis } from '../../src/catalog/types.ts'
import { typeToString } from './type-to-string.ts'
import { findInterface, isOwnApi, readComment } from './typedoc.ts'

/**
 * 接口 → props 清单。
 *
 * 变体轴行只在承载 recipe 的那个 part 上出现（即 Root），其余 part 的轴名一律跳过：
 * tv 的 variants 类型被注入到所有 part 的类型面上，不筛会重复四五遍。
 */
export function extractProps(
  modName: string,
  interfaceName: string,
  variants: ComponentVariantAxis[],
  withAxes: boolean,
): ComponentProp[] {
  const iface = findInterface(modName, interfaceName)
  const axisByName = new Map(variants.map((axis) => [axis.axis, axis]))
  const props: ComponentProp[] = []
  for (const prop of iface.children ?? []) {
    // `className` 不进文档表：它在每个组件上的语义完全相同（拼到根节点），
    // 单列一行只是把同一句话重复 N 遍，而 `classNames`（按 slot 分）才是要讲的那层
    if (prop.name === 'className') continue

    // 变体轴挂在承载 recipe 的那个 part 上（即 Root）。别的 part 的类型面通常也继承了
    // 轴名（tv 的 variants 类型），但语义上不生效，进表只会每个 part 都重复一遍轴。
    const axis = withAxes ? axisByName.get(prop.name) : undefined
    if (axis) {
      const union = axis.values.map((value) => `'${value}'`).join(' | ')
      props.push({
        name: prop.name,
        // 轴的静态类型在 typedoc 里是映射类型（只会给出 unknown），
        // 用 recipe 的值域拼联合更准，也顺带把轴注释带进描述列
        type: prop.flags?.isOptional ? `${union} | undefined` : union,
        optional: prop.flags?.isOptional ?? false,
        defaultValue: axis.defaultValue,
        description: axis.description,
      })
      continue
    }
    if (!withAxes && axisByName.has(prop.name)) continue

    if (!isOwnApi(prop.sources?.[0]?.fileName ?? '')) continue
    const { description, deprecated, since, default: defaultValue } = readComment(prop)
    props.push({
      name: prop.name,
      type: typeToString(prop.type),
      optional: prop.flags?.isOptional ?? false,
      defaultValue,
      description,
      ...(since ? { since } : {}),
      ...(deprecated ? { deprecated } : {}),
    })
  }
  // 排序：变体轴按 recipe 声明序置顶（它们是「调这个组件外观」的第一层），
  // 其余按名字字母序。typedoc 的 source-order 跨次生成偶有漂移，gen 侧定序保证 diff 干净。
  const axisOrder = new Map(variants.map((axis, index) => [axis.axis, index]))
  props.sort((a, b) => {
    const left = axisOrder.get(a.name)
    const right = axisOrder.get(b.name)
    if (left !== undefined || right !== undefined) {
      if (left === undefined) return 1
      if (right === undefined) return -1
      return left - right
    }
    return a.name.localeCompare(b.name)
  })
  return props
}
