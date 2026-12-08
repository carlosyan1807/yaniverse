import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * date-input 文案表（三级优先：显式 prop > ConfigProvider `dateInput.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface DateInputTranslations extends Translations {}

/** 内建缺省表（中文） */
export const dateInputTranslations: Filled<DateInputTranslations> = {
  /** 编辑区占位文案（按编辑段类型） */
  placeholder: () => ({
    day: '日',
    month: '月',
    year: '年',
    hour: '时',
    minute: '分',
    second: '秒',
    dayPeriod: '时段',
    era: '纪元',
  }),
  /** 编辑段的 aria-label */
  segmentLabel: (type) => {
    switch (type) {
      case 'era':
        return '纪元'
      case 'year':
        return '年'
      case 'month':
        return '月'
      case 'day':
        return '日'
      case 'hour':
        return '时'
      case 'minute':
        return '分'
      case 'second':
        return '秒'
      case 'dayPeriod':
        return '时段'
      case 'timeZoneName':
        return '时区'
    }
  },
}
