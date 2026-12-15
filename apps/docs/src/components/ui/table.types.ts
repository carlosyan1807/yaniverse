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

/** 组件单元格：`Component` 由 table 渲染，`class` 附加到所在 td。 */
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
