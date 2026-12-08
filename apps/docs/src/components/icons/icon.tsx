/**
 * 图标（React 渲染器，供岛内使用）。
 *
 * 底座复用 `@yaniverse/react` 导出的 `Icon` 基座（`data-icon-root` 锚、`1.25em`
 * 默认尺寸、`aria-hidden`/`role` 的标签感知、`currentColor` 着色），本组件只负责
 * 把 `icon-set.gen.ts` 的原始 SVG 数据喂给底座。
 *
 * 无障碍：透传 `aria-label` / `aria-labelledby` 时底座按可读图标处理，否则按装饰性。
 */

/* biome-ignore-all lint/security/noDangerouslySetInnerHtml: 内容来自 iconify 官方集合的构建期产物，非用户输入 */
import type { IconProps as BaseIconProps } from '@yaniverse/react/components'
import { Icon as IconBase } from '@yaniverse/react/components'

import { iconBodies } from './icon-set.gen.ts'

/** 文档站内置图标全名。 */
export type IconName = keyof typeof iconBodies

export interface IconProps extends Omit<BaseIconProps, 'children' | 'viewBox'> {
  /** iconify 全名（如 `tabler:minus`） */
  name: IconName
}

export function Icon({ name, ...props }: IconProps) {
  const icon = iconBodies[name]
  return (
    <IconBase
      viewBox={`0 0 ${icon.w} ${icon.h}`}
      data-iconset={name.split(':')[0]}
      {...props}
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  )
}
