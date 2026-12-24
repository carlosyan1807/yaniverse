'use client'

import { isArray, isBoolean, isNil, isNonEmptyString, isString } from '@yaniverse/toolkit'

import { dataAttr } from '#/utils/index.ts'

import type { ContentProps } from './primitives.ts'
import { Content, partAttrs, useStyleContext } from './primitives.ts'

export interface BadgeContentProps extends ContentProps {
  /**
   * 是否显示徽章。设为 `false` 时仅视觉隐藏：保留 DOM 与内容、带 `aria-hidden="true"`、不输出 `role`、不接收指针事件，也不落 `data-badge-visible`。
   * @defaultValue `true`
   */
  visible?: boolean
}

/** 内容是否为空：`null`、`undefined`、`boolean`、空串、纯空白串与空数组（含嵌套）视作空，空内容自动呈圆点 */
function isEmptyChildren(node: unknown): boolean {
  if (isNil(node) || isBoolean(node)) return true
  // TODO：toolkit 补 `isEmptyString` 后替换手写 `trim`
  if (isString(node)) return node.trim().length === 0
  if (isArray(node)) return node.every(isEmptyChildren)
  return false
}

/**
 * 徽章本体：视觉与无障碍语义都在它身上；`<Badge>` 与 `<Badge.Content>` 指向同一个组件。
 *
 * 放进 `<Badge.Root>` 时继承包裹层的定位与外观；也可以直接放进非裁剪的定位宿主。未提供内容时默认显示为圆点。
 *
 * 可见且（非圆点，或圆点带非空 `aria-label`）时输出 `role="status"`；`visible={false}` 仅视觉隐藏，保留 DOM 与内容、带 `aria-hidden="true"` 且不接收指针事件。徽章是纯展示件：不自动添加 `tabIndex`、`inert` 或交互角色。
 *
 * @element div
 */
export function BadgeContent({
  children,
  dot: dotProp,
  visible = true,
  'aria-label': ariaLabel,
  ...rest
}: BadgeContentProps) {
  const ctx = useStyleContext()
  const dot = dotProp ?? ctx?.variantProps.dot ?? isEmptyChildren(children)

  return (
    <Content
      {...partAttrs.content}
      role={visible && (!dot || isNonEmptyString(ariaLabel)) ? 'status' : undefined}
      aria-label={ariaLabel}
      aria-hidden={!visible || undefined}
      {...rest}
      dot={dot}
      data-badge-visible={dataAttr(visible)}>
      {!dot && children}
    </Content>
  )
}

BadgeContent.displayName = 'BadgeContent'
