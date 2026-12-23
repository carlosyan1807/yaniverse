/**
 * 组件提取物与人工覆写的纯合并。
 *
 * 不依赖 Vite `import.meta.glob`、Node fs 或 YAML 解析：Vite 侧 loader 与
 * Astro content loader 各自负责读取原始文件，再把解析后的两份数据交给这里。
 */
import type { ComponentApi, ComponentDoc, ComponentOverrides, FrameworkOverrides } from './types.ts'

/** 逐字段浅合并：只覆盖写了的键，其余沿用提取物。`name` / `axis` 是查找键，不在覆盖面内。 */
export function mergeComponentDoc(
  api: ComponentApi,
  overrides: ComponentOverrides | undefined,
  frameworkOverrides?: FrameworkOverrides,
): ComponentDoc {
  return {
    component: api.component,
    examples: overrides?.examples ?? {},
    variants: api.variants.map((axis) => {
      const patch = overrides?.variants?.[axis.axis]
      return patch ? { ...axis, ...patch } : axis
    }),
    parts: api.parts.map((part) => {
      const patch = overrides?.parts?.[part.name]
      return {
        name: part.name,
        // `@element` 只来自源码注解，不可被 overrides 覆盖：它是事实，不是文案
        ...(part.element ? { element: part.element } : {}),
        // 是否是独立组件同样只来自生成物：它决定标题用 `IconButton` 还是 `Button.IconButton`
        ...(part.standalone ? { standalone: true } : {}),
        description: patch?.description ?? part.description,
        props: part.props.map((prop) => {
          const propPatch = patch?.props?.[prop.name]
          const sharedDescription = frameworkOverrides?.componentProps?.[prop.name]?.description
          if (!propPatch && sharedDescription === undefined) return prop
          return {
            ...prop,
            ...propPatch,
            // 优先级：组件级 overrides > 框架级共享 overrides > 提取物源码描述
            description: propPatch?.description ?? sharedDescription ?? prop.description,
          }
        }),
        dataAttrs: patch?.dataAttrs ?? [],
      }
    }),
  }
}
