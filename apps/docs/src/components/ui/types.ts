/** 表格列：`key` 只做数据键，文案由消费者通过 `label` 传入。 */
export interface TableColumn {
  key: string
  /** 表头文案（必填；table 本身不查 i18n） */
  label: string
  /** 列宽（CSS 长度，如 `12rem` / `30%`）；缺省按内容分配 */
  width?: string
  /** 该列所有单元格不换行（如默认值列） */
  nowrap?: boolean
  /** 该列 th 的附加类（走 `cn`，消费者覆盖在后） */
  thClass?: string
  /** 该列 td 的附加类（走 `cn`，消费者覆盖在后） */
  tdClass?: string
}

/**
 * 组件单元格：`Component` 必须是可渲染的组件函数（`table-row` 运行时守卫校验），
 * `class` 附加到所在 td。
 *
 * 行数据是「列键 → 单元格」的通用袋，无法在类型层把 `props` 与各组件自身的入参
 * 形状关联；不为 docs 内部表格引入泛型列定义，组件声明错误在构建渲染时直接报错。
 */
export interface TableComponentCell {
  Component: unknown
  props?: Record<string, unknown>
  class?: string
}

/** 单元格：字符串原样输出，或交给 Astro 组件渲染。 */
export type TableCell = string | TableComponentCell

/** 一行数据：列键 → 单元格内容。 */
export type TableRow = Record<string, TableCell | undefined>

/** 一个可折叠行组：toggle 行 + 组内行，组内行初始收起。 */
export interface TableCollapsibleGroup {
  label: string
  rows: TableRow[]
}

/** docs 站 Astro 组件共用的 part 级 className 通道（形状对齐 React 侧 `classNames`）。 */
export interface WithPartClassNames<Parts extends PropertyKey> {
  /** 以 recipe part 名为键覆盖对应部件的 className；根节点额外覆盖也可走 `class`，后者最后合并。 */
  classNames?: Partial<Record<Parts, string>> | undefined
}
