'use client'

import type { CSSProperties, ReactNode } from 'react'
import { Children, cloneElement, isValidElement } from 'react'

import { IconExternalLink } from '#/components/icons/index.ts'

import { LinkIndicator } from './link-indicator.tsx'
import { LinkRoot } from './link-root.tsx'
import type { RootProps } from './primitives.ts'
import { usePartProps } from './primitives.ts'

/** 是否外链：http(s) 且 hostname 与当前页不同；相对路径 / hash / mailto: 等一律内链 */
function isExternalUrl(href?: string): boolean {
  if (!href) return false

  try {
    const url = new URL(href, 'http://localhost')

    // 非 http(s) 协议（如 mailto:、tel:）不算外链
    if (!url.protocol.startsWith('http')) return false

    // 浏览器环境检查 hostname
    if (typeof window !== 'undefined') {
      return url.hostname !== window.location.hostname
    }

    // SSR 时无法判断 hostname，保守处理为内链
    return false
  } catch {
    // 相对路径 /path、#hash、?query 解析失败 → 内链
    return false
  }
}

/** children 中是否已含 `Link.Indicator`（按组件引用判定，不依赖 displayName 字符串） */
function hasLinkIndicatorChild(children: ReactNode): boolean {
  let found = false

  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === LinkIndicator) {
      found = true
    }
  })

  return found
}

export interface LinkProps extends RootProps {
  /**
   * 外链标记内容；传 `false` 关闭，传 `null` 等同未传，传节点替换内置箭头。
   *
   * @defaultValue `<IconExternalLink />`
   */
  externalIndicator?: ReactNode | false
}

/**
 * 外链（跨 hostname 的 http(s)）自动附加 `target="_blank"` 与
 * `rel="noopener noreferrer"`，并显示外链标记；SSR 阶段按内链渲染，水合后按客户端判定。
 *
 * @element a
 */
export function Link({ externalIndicator, children, ...rest }: LinkProps) {
  const external = isExternalUrl(rest.href)

  return (
    <LinkRoot {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
      {external && externalIndicator !== false && !hasLinkIndicatorChild(children) ? (
        <ExternalIndicator externalIndicator={externalIndicator} />
      ) : null}
    </LinkRoot>
  )
}

Link.displayName = 'Link'

/** 外链标记位：渲染于 Root 上下文内，样式取 indicator 槽（跟随 Link 的 variant / classNames） */
function ExternalIndicator({ externalIndicator }: { externalIndicator: LinkProps['externalIndicator'] }) {
  // 用户 ReactNode 就地注入 indicator 槽类名（不额外包裹一层）。className/style 一并交给
  // usePartProps：Root 级 classNames.indicator / styles.indicator 与组件级 className 同走一条
  // 合并链（twMerge 顺序合并，越近处越强），见 conventions/react.md 的 usePartProps 节。
  const userProps = isValidElement<{ className?: string; style?: CSSProperties }>(externalIndicator)
    ? {
        ...(externalIndicator.props.className === undefined ? {} : { className: externalIndicator.props.className }),
        ...(externalIndicator.props.style === undefined ? {} : { style: externalIndicator.props.style }),
      }
    : {}
  const { partClassName, partStyle } = usePartProps('indicator', userProps)

  if (isValidElement<{ className?: string; style?: CSSProperties }>(externalIndicator)) {
    return cloneElement(externalIndicator, {
      className: partClassName,
      ...(partStyle === undefined ? {} : { style: partStyle }),
    })
  }

  return <IconExternalLink aria-hidden className={partClassName} style={partStyle} />
}
