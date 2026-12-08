import type { Filled } from '#/components/shared/index.ts'

import type { Translations } from './primitives.ts'

/**
 * carousel 文案表（三级优先：显式 prop > ConfigProvider `carousel.translations` > 本表）。
 *
 * 缺省为中文兜底；生产消费由应用层经 ConfigProvider 注入 i18n 词条。
 */
export interface CarouselTranslations extends Translations {}

/** 内建缺省表（中文） */
export const carouselTranslations: Filled<CarouselTranslations> = {
  /** 下一张按钮的 aria-label */
  nextTrigger: '下一张',
  /** 上一张按钮的 aria-label */
  prevTrigger: '上一张',
  /** 指示点的 aria-label */
  indicator: (index) => `第 ${index + 1} 张`,
  /** 幻灯片条目的 aria-label */
  item: (index, count) => `第 ${index + 1} 张，共 ${count} 张`,
  /** 开始自动播放按钮的 aria-label */
  autoplayStart: '开始自动播放',
  /** 暂停自动播放按钮的 aria-label */
  autoplayStop: '暂停自动播放',
  /** 进度文本（读屏播报） */
  progressText: ({ page, totalPages }) => `第 ${page} 张，共 ${totalPages} 张`,
}
