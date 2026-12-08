import type { ReactNode } from 'react'
import { Children, Fragment, isValidElement } from 'react'

import { isBoolean, isNil } from '@yaniverse/toolkit'

import { walkChildren } from '#/utils/walk-children.ts'
import { warning } from '#/utils/warning.ts'

import { KbdSeparator } from './kbd-separator.tsx'

/**
 * 子树是否含有目标部件。
 *
 * 只穿透 `Fragment`、不下钻其他元素——Kbd 的部件是「自家直接结构」，
 * 钻进别人的包装件只会误判（与 `internal/item-text.ts` 的全量下钻相反）。
 */
function contains(node: ReactNode, target: unknown): boolean {
  let found = false

  walkChildren(node, {
    visit: (child) => {
      if (child.type === target) {
        found = true
        return 'stop'
      }
      return child.type === Fragment ? 'descend' : 'skip'
    },
  })

  return found
}

/** 组装配是否含显式分隔符（含 Fragment 包裹；与校验同口径）。 */
export function containsSeparator(node: ReactNode): boolean {
  return contains(node, KbdSeparator)
}

/** 组叶子是否为合法单键（Kbd 糖 / Kbd.Root 哑盒）或分隔符（Fragment 透明穿透，displayName 比对避循环导入）。 */
function isAllowedGroupLeaf(node: ReactNode): boolean {
  return Children.toArray(node).every((child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) {
      // 条件渲染残留（null/boolean）放行；裸串/数字须先经 Kbd 包裹
      if (isNil(child) || isBoolean(child)) return true
      return false
    }
    if (child.type === KbdSeparator) return true
    if (child.type === Fragment) return isAllowedGroupLeaf(child.props.children)
    const displayName = (child.type as { displayName?: unknown }).displayName
    return displayName === 'Kbd' || displayName === 'KbdRoot'
  })
}

/**
 * Kbd 内容校验（dev-only，不阻断渲染）：一个 Kbd 即一个键——
 * 多子件（一帽多键）与 Separator（组合层部件）都不允许出现在单键内，
 * 多键组合请用 Kbd.Group。
 */
export function validateKbdChildren(children: ReactNode): void {
  if (Children.count(children) > 1) {
    warning('Kbd', '单键只接受单个内容——多键组合请用 <Kbd.Group> 包裹（一个 Root 即一个键）。')
  }
  if (contains(children, KbdSeparator)) {
    warning(
      'Kbd',
      'Kbd.Separator 只能作为 Kbd.Group 的直接子节点，不允许出现在单键（Kbd）内——多键组合请用 <Kbd.Group> 包裹。',
    )
  }
}

/**
 * KbdGroup 内容校验（dev-only，不阻断渲染）：组内叶子须为 Kbd 单键
 * （糖或哑盒），裸串/裸元素请先经 Kbd 包裹。
 */
export function validateKbdGroupChildren(leaves: ReactNode): void {
  if (!isAllowedGroupLeaf(leaves)) {
    warning('KbdGroup', '组内叶子须为 Kbd 单键——裸内容请用 Kbd 包裹后再放入组内。')
  }
}
