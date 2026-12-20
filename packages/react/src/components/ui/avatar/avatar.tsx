'use client'

import type { ReactEventHandler, ReactNode } from 'react'
import { useState } from 'react'

import type { GetInitialsOptions } from '@yaniverse/toolkit/string'

import { Spinner } from '#/components/icons/index.ts'
import { withoutAsChild } from '#/components/shared/index.ts'
import { splitProps, warning } from '#/utils/index.ts'

import { AvatarFallback } from './avatar-fallback.tsx'
import { AvatarImage } from './avatar-image.tsx'
import { AvatarRoot } from './avatar-root.tsx'
import type { ImageProps, RootProps } from './primitives.ts'

// 完全体向 img 槽透传的原生属性白名单；长尾需求走零件 Avatar.Image。
const imagePassthroughKeys = [
  'crossOrigin',
  'referrerPolicy',
  'sizes',
  'srcSet',
  'loading',
  'fetchPriority',
  'decoding',
  'onLoad',
  'onError',
] as const satisfies readonly (keyof ImageProps)[]

type ImagePassthrough = Pick<ImageProps, (typeof imagePassthroughKeys)[number]>

// children 接管时会被忽略的自动组装参数。
const avatarAutoPropKeys = [
  'src',
  'alt',
  'fallback',
  'delayMs',
  'loadingIndicator',
  'initials',
  ...imagePassthroughKeys,
] as const

// div 与 img 的 onError/onLoad 签名冲突，只保留 img 侧。
export interface AvatarProps extends Omit<RootProps, 'onError' | 'onLoad' | 'asChild'>, ImagePassthrough {
  /** 图片地址；缺省时只渲染回退内容。 */
  src?: string | undefined
  /** 图片替代文本；缺省时使用字符串 fallback。 */
  alt?: string | undefined
  /** 回退内容；字符串按姓名处理并自动取首字母。 */
  fallback?: ReactNode
  /**
   * 加载指示器的延迟毫秒数；仅加载分支生效。
   * 错误或无 `src` 时立即显示回退内容。
   * @defaultValue `300`
   */
  delayMs?: number | undefined
  /**
   * 加载指示器；仅加载分支生效。
   * 传 `null` 可只保留占位、不显示图标。
   * @defaultValue `<Spinner />`
   */
  loadingIndicator?: ReactNode
  /**
   * 字符串 fallback 的缩写控制；仅字符串生效。
   * `false` 直显；对象透传 `getInitials` 选项。
   */
  initials?: GetInitialsOptions | false | undefined
}

/**
 * 根据图片加载状态自动组合 `Avatar.Image` 与 `Avatar.Fallback`。
 *
 * @element div
 */
export function Avatar(props: AvatarProps) {
  const {
    src,
    alt,
    fallback,
    delayMs = 300,
    loadingIndicator = defaultAvatarLoadingIndicator,
    initials,
    children,
    ...rest
  } = withoutAsChild(props)
  if (process.env.NODE_ENV !== 'production' && children != null) {
    const ignored = avatarAutoPropKeys.filter((key) => props[key] !== undefined)
    if (ignored.length > 0) {
      warning('Avatar', `children 已接管自动组装，以下参数被忽略：${ignored.join(', ')}`)
    }
  }
  // 整组切出 img 属性；未出现的键不会以 undefined 覆盖。
  const [imageProps, rootProps] = splitProps(rest, imagePassthroughKeys)
  // children 存在时完全自组装，自动逻辑让路。
  return (
    <AvatarRoot {...rootProps}>
      {children ?? (
        <AvatarContent
          key={src}
          src={src}
          alt={alt ?? (typeof fallback === 'string' ? fallback : undefined)}
          fallback={fallback}
          delayMs={delayMs}
          loadingIndicator={loadingIndicator}
          initials={initials}
          {...imageProps}
        />
      )}
    </AvatarRoot>
  )
}

Avatar.displayName = 'Avatar'

// loading 分支的默认指示器。
const defaultAvatarLoadingIndicator = <Spinner className="size-[45%]" />

interface AvatarContentProps extends ImagePassthrough {
  src: string | undefined
  alt: string | undefined
  fallback: ReactNode
  delayMs: number
  loadingIndicator: ReactNode
  initials: GetInitialsOptions | false | undefined
}

// 自动组装体：src 切换时重建子树，避免错误与计时状态残留。
function AvatarContent({ src, alt, fallback, delayMs, loadingIndicator, initials, ...imageProps }: AvatarContentProps) {
  const [errored, setErrored] = useState(false)

  if (!src || errored) {
    return <AvatarFallback initials={initials}>{fallback}</AvatarFallback>
  }
  // 先记录错误，再调用用户回调。
  const handleError: ReactEventHandler<HTMLImageElement> = (event) => {
    setErrored(true)
    imageProps.onError?.(event)
  }
  return (
    <>
      <AvatarImage src={src} alt={alt} {...imageProps} onError={handleError} />
      <AvatarFallback delayMs={delayMs} loadingIndicator={loadingIndicator} initials={initials}>
        {fallback}
      </AvatarFallback>
    </>
  )
}
