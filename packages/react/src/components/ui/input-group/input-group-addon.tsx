'use client'

import type { AddonProps } from './primitives.ts'
import { Addon, partAttrs } from './primitives.ts'

export type InputGroupAddonAlign = 'inline-start' | 'inline-end' | 'block-start' | 'block-end'

export interface InputGroupAddonProps extends Omit<AddonProps, 'align'> {
  /**
   * 装饰位方向：行内起止或纵排头尾。
   *
   * @defaultValue `'inline-start'`
   */
  align?: InputGroupAddonAlign | undefined
}

/**
 * 放置图标、文本或快捷键提示等附加内容。
 *
 * @element div
 */
export function InputGroupAddon({ align = 'inline-start', ...rest }: InputGroupAddonProps) {
  return <Addon {...partAttrs.addon} data-align={align} {...rest} />
}

InputGroupAddon.displayName = 'InputGroupAddon'
