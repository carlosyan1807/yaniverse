'use client'

import type { MediaProps } from './primitives.ts'
import { Media, partAttrs } from './primitives.ts'

export interface CardMediaProps extends MediaProps {}

/**
 * 可放置图片、视频等媒体内容。
 *
 * @element figure
 */
export function CardMedia(props: CardMediaProps) {
  return <Media {...partAttrs.media} {...props} />
}

CardMedia.displayName = 'CardMedia'
