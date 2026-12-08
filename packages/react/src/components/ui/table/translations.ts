/**
 * Table 文案表（三级优先：显式 prop > ConfigProvider `table.translations` > 本表）。
 *
 * 缺省为中文默认文案；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 * 字段名与 data-table 既有 labels 对齐（`empty` / `loading`）——data-table 侧将来
 * 以 `DataTableLabels extends TableTranslations & PaginationTranslations` 继承扩展。
 *
 * 注：`empty` / `loading` 的包装入口（prop / context）待空态、加载部件迁入 ui/table
 * 时接线（**声明式预置**，库层 API 面按消费矩阵先定）；`expand` 已由
 * `Table.ExpandTrigger` 消费（label prop > provider > 缺省）。
 */
export interface TableTranslations {
  /** 空态占位文案 */
  empty?: string
  /** 加载遮罩文案 */
  loading?: string
  /** 行展开触发器的双态文案（`Table.ExpandTrigger` 的 aria-label 缺省） */
  expand?: { expand: string; collapse: string }
}

/** 内建缺省表（中文） */
export const tableTranslations: Required<TableTranslations> = {
  empty: '暂无数据',
  loading: '加载中…',
  expand: { expand: '展开', collapse: '收起' },
}
