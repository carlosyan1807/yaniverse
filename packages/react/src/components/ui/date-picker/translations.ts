import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * date-picker 文案表（三级优先：显式 prop > ConfigProvider `datePicker.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface DatePickerTranslations extends Translations {}

/** 内建缺省表（中文） */
export const datePickerTranslations: Filled<DatePickerTranslations> = {
  /** 日期单元格的 aria-label */
  dayCell: (state) => `${state.value.year} 年 ${state.value.month} 月 ${state.value.day} 日`,
  /** 下一视图按钮的 aria-label（按当前视图） */
  nextTrigger: (view) => `下一个${view === 'day' ? '月' : view === 'month' ? '年' : '十年'}`,
  /** 月份选择器的 aria-label */
  monthSelect: '选择月份',
  /** 年份选择器的 aria-label */
  yearSelect: '选择年份',
  /** 视图切换按钮的 aria-label */
  viewTrigger: (view, nextView) =>
    view === 'day' ? `切换到${nextView === 'year' ? '年' : '月'}视图` : `切换回${nextView === 'day' ? '日' : '月'}视图`,
  /** 上一视图按钮的 aria-label（按当前视图） */
  prevTrigger: (view) => `上一个${view === 'day' ? '月' : view === 'month' ? '年' : '十年'}`,
  /** 预设日期区间按钮的 aria-label */
  presetTrigger: (value) => `选择 ${value.join(' 至 ')}`,
  /** 清除触发器的 aria-label */
  clearTrigger: '清除日期',
  /** 日历触发器的 aria-label（按展开状态切换） */
  trigger: (open) => (open ? '收起日历' : '打开日历'),
  /** 日历内容区的 aria-label */
  content: '日历',
  /** 日期占位文案（按 locale 返回年/月/日标签） */
  placeholder: () => ({ year: '年', month: '月', day: '日' }),
  /** 星期列表头的 aria-label */
  weekColumnHeader: '周',
  /** 周数列的 aria-label */
  weekNumberCell: (weekNumber) => `第 ${weekNumber} 周`,
}
