'use client'

import type { ReactNode } from 'react'
import { Children, useEffect } from 'react'

import { isNonEmptyString } from '@yaniverse/toolkit'

import { KbdGroupOptionsContext } from './context.ts'
import { Kbd } from './kbd.tsx'
import { KbdSeparator } from './kbd-separator.tsx'
import type { KbdKeyValue } from './keys.ts'
import type { GroupProps } from './primitives.ts'
import { Group, partAttrs } from './primitives.ts'
import { containsSeparator, validateKbdGroupChildren } from './validate-structure.ts'

interface KbdGroupBaseProps extends Omit<GroupProps, 'children'> {
  /**
   * 自动穿插的分隔符；传 `null`、`false` 或空串可关闭。
   *
   * @defaultValue `'+'`
   */
  separator?: ReactNode
  /** 是否优先符号形态；`keyValues` 模式直达各键，`children` 模式经组上下文继承。 */
  useGlyphs?: boolean | undefined
}

export interface KbdGroupKeyValuesProps extends KbdGroupBaseProps {
  /** 按顺序渲染的键名数组（至少一项）。 */
  keyValues: [KbdKeyValue, ...KbdKeyValue[]]
  children?: never
}

export interface KbdGroupChildrenProps extends KbdGroupBaseProps {
  keyValues?: undefined
  /** 组合的子键节点；子键应为 `Kbd` 或 `Kbd.Root`。 */
  children?: ReactNode
}

export type KbdGroupProps = KbdGroupKeyValuesProps | KbdGroupChildrenProps

/**
 * 表示一次完整输入。
 *
 * 传 `keyValues` 由组件渲染按键并自动穿插分隔符；传 `children` 可自定义组合，
 * 显式使用 `Kbd.Separator` 时由调用方接管全部分隔符。两种模式互斥。
 * 组合内各按键分别朗读，不合并为单个无障碍名称。
 *
 * @element kbd
 */
export function KbdGroup(props: KbdGroupProps) {
  const { keyValues, children, separator = '+', useGlyphs, ...rest } = props

  const validValues = keyValues?.map((key) => key.trim()).filter((key) => isNonEmptyString(key))
  const leaves: ReactNode[] =
    validValues === undefined
      ? Children.toArray(children)
      : validValues.map((value, index) => <Kbd key={`${value}-${index}`} keyValue={value} />)

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      validateKbdGroupChildren(leaves)
    }
  }, [leaves])

  if (leaves.length === 0) return null

  const manual = containsSeparator(leaves)
  // 空分隔（null / false / 空串）跳过自动穿插：mac glyph 无缝惯例，不留空槽占 gap
  const skipSeparator =
    separator === null || separator === false || (typeof separator === 'string' && separator.trim() === '')
  const content =
    manual || skipSeparator
      ? leaves
      : leaves.flatMap((leaf, index) =>
          index === 0 ? [leaf] : [<KbdSeparator key={`separator-${index}`}>{separator}</KbdSeparator>, leaf],
        )

  return (
    <KbdGroupOptionsContext.Provider value={{ useGlyphs }}>
      <Group {...partAttrs.group} {...rest}>
        {content}
      </Group>
    </KbdGroupOptionsContext.Provider>
  )
}

KbdGroup.displayName = 'KbdGroup'
