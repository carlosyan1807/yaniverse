'use client'

import type { ImageProps } from './primitives.ts'
import { Image, useAvatarContext } from './primitives.ts'
export interface AvatarImageProps extends ImageProps {
  /**
   * 图片解码方式；`async` 可避免解码阻塞首帧。
   * @defaultValue `'async'`
   */
  decoding?: ImageProps['decoding']
}

/**
 * 默认 `decoding="async"`；始终保留 `hidden={false}` 以承接加载/错误过渡，
 * `aria-hidden` 随加载状态切换。
 *
 * @element img
 */
export function AvatarImage({ decoding = 'async', ...props }: AvatarImageProps) {
  const { loaded } = useAvatarContext()
  return <Image {...props} decoding={decoding} hidden={false} aria-hidden={props['aria-hidden'] ?? !loaded} />
}

AvatarImage.displayName = 'AvatarImage'
