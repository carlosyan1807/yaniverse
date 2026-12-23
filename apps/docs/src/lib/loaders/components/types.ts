/**
 * 组件文档页的三层契约，以及「提取物 → 覆写 → 渲染」的数据流。
 *
 *   ① ComponentApi       gen:docs 从源码/recipe 提取的事实，落 react.gen.json，人只读
 *   ② ComponentOverrides 人工覆写，手写 overrides.<lang>.yaml，按组件 part 分段
 *   ③ ComponentDoc       两者在渲染期合并的结果，组件件只认这一层
 *
 * 只有第 ③ 层是「一个 part 的 props 齐了」的完整形态；前两层各自残缺是设计本意：
 * 提取物拿不到 zh 文案，覆写不知道源码里有什么。
 */

/** prop 的声明来源：`own` = packages/react，其余为上游包。 */
export type ComponentPropOrigin = 'own' | 'ark' | 'zag'

/** 单个 prop 的提取事实（①层）。 */
export interface ComponentProp {
  name: string
  /** 声明来源（typedoc `sources[0].fileName`）：自有 / @ark-ui / @zag-js */
  origin: ComponentPropOrigin
  /** 展示用类型串（`'sm' | 'md' | undefined` 这种） */
  type: string
  optional: boolean
  /** 默认值的源码写法（例如 `'sm'`、`<Spinner />`）；无默认值时缺省 */
  defaultValue?: string
  /** 提取到的描述（zh 项目通常是中文；ark/zag 来源会是英文原文） */
  description: string
  since?: string
  deprecated?: string
}

/**
 * 一个 part 的提取事实（①层）。name 是 part 键：
 * - 主组件：组件 PascalCase 名（`Avatar` / `Select`）；
 * - `Object.assign` 成员：成员键（`Root` / `Content` / `RootProvider`）；
 * - 独立组件：导出名（`IconButton`，且 standalone=true）。
 * 展示标题由 api-sections.ts 按「主组件/独立组件 → name，其余 → Component.Name」拼。
 */
export interface ComponentApiPart {
  name: string
  /** 渲染元素，来自源码 JSDoc 的 `@element`（`div` / `span` / `none` …）；未标注时缺省 */
  element?: string
  /** 组件目录里的独立组件（不在主组件的 Object.assign 装配体内，如 button 的 IconButton） */
  standalone?: boolean
  /** part 级注释（组件目标声明上的 JSDoc）；空串表示源码没写 */
  description: string
  props: ComponentProp[]
}

/** 一个类型声明的提取事实（①层）：源码原文，供 UI 直接展示。 */
export interface ComponentTypeDecl {
  /** 声明源码文本（interface / type alias 原样摘录，不做语法重组） */
  code: string
}

/** recipe 变体轴（①层）。 */
export interface ComponentVariantAxis {
  axis: string
  /** 展示用类型串（typedoc 的轴静态类型：`boolean` / `'sm' | 'md'`） */
  type: string
  values: string[]
  /** 默认值的源码写法（例如 `'md'`、`true`）；无默认值时缺省 */
  defaultValue?: string
  description: string
}

/** react.gen.json 的整体形态（①层）。 */
export interface ComponentApi {
  component: string
  variants: ComponentVariantAxis[]
  parts: ComponentApiPart[]
  /**
   * 类型名 → 源码声明原文：公开导出的 interface/type alias，排除各 part 的直接 props
   * 类型与 Context/use 家族，供 UI 的类型链接/tooltip 直接展示
   */
  types: Record<string, ComponentTypeDecl>
}

/** `data-*` 属性的说明（②层，提取不到，只能手写）。 */
export interface ComponentDataAttr {
  attr: string
  description: string
}

/** 示例注解文案：示例名 → 示例内文案键 → 当前语言的文案。 */
export type ComponentExampleTexts = Record<string, Record<string, string>>

/**
 * 框架级共享覆写（②层）：跨组件共享的 prop 文案。
 *
 * 与组件级 `overrides.<lang>.yaml` 分开存放；同一 prop 名在 `componentProps`
 * 里只维护一份，合并时由组件级覆写覆盖。
 */
export interface FrameworkOverrides {
  /** prop 名 → 共享文案；对所有含该 prop 的组件/part 生效 */
  componentProps?: Record<string, { description: string }>
}

/**
 * 组件级人工覆写（②层）。按 part 分段，逐字段浅覆盖。
 *
 * `name` / `axis` / variant 的 `type` 不在可覆盖面内——`name`/`axis` 是查找键，
 * 改了等于新增一条而不是覆盖一条；`type` 来自 recipe 事实，不随文案覆写变化。
 */
export interface ComponentOverrides {
  /** 示例源码注释里 `{{key}}` 的文案；按示例名分组 */
  examples?: ComponentExampleTexts
  parts?: Record<
    string,
    {
      /** 覆盖 part 级注释：文档站想说的和源码不一样时写这里，没写则沿用提取物 */
      description?: string
      /** 整段提供：data 属性清单是人工创作的，没有「部分覆盖」的语义 */
      dataAttrs?: ComponentDataAttr[]
      /** 逐字段覆盖：只写要改的键，其余沿用提取物；来源是事实，不可覆盖 */
      props?: Record<string, Partial<Omit<ComponentProp, 'name' | 'origin'>>>
    }
  >
  variants?: Record<string, Partial<Omit<ComponentVariantAxis, 'axis' | 'type'>>>
}

/** 合并后的 part（③层）：提取事实 + 人工补的 data 属性。 */
export interface ComponentDocPart extends ComponentApiPart {
  dataAttrs: ComponentDataAttr[]
}

/** 合并后的整页数据（③层）。 */
export interface ComponentDoc {
  component: string
  examples: ComponentExampleTexts
  variants: ComponentVariantAxis[]
  parts: ComponentDocPart[]
}
