'use client'

import type { ReactNode } from 'react'
import { useEffect } from 'react'

import { isNonEmptyString } from '@yaniverse/toolkit'

import { withoutAsChild } from '#/components/shared/index.ts'

import { useKbdGroupOptions } from './context.ts'
import type { KbdRootProps } from './kbd-root.tsx'
import { KbdRoot } from './kbd-root.tsx'
import type { KbdKeyValue } from './keys.ts'
import { KeyLabel, partAttrs } from './primitives.ts'
import { useKeyResolver } from './resolve-key.ts'
import { validateKbdChildren } from './validate-structure.ts'

export interface KbdProps extends Omit<KbdRootProps, 'children' | 'asChild'> {
  /** 单键内容。字符串参与键表解析；节点原样渲染。 */
  children?: ReactNode
  /**
   * 键名或别名；传入后按平台解析显示文本与无障碍名称，字符串 `children` 作为显示覆盖。
   * 不传时，字符串 `children` 兼作查表键。
   */
  keyValue?: KbdKeyValue | undefined
  /** 是否优先符号形态；缺省时按组继承，无组时按平台决定（macOS 显示符号）。 */
  useGlyphs?: boolean | undefined
}

/**
 * 一个实例表示一个键，多键组合请用 `Kbd.Group`。
 *
 * 显示文本与无障碍名称不一致时，以内层 `<abbr title>` 提供完整名称。
 *
 * @element kbd
 */
export function Kbd(props: KbdProps) {
  const { children, keyValue, useGlyphs, ...rest } = withoutAsChild(props)
  const groupOptions = useKbdGroupOptions()
  const resolve = useKeyResolver(useGlyphs ?? groupOptions.useGlyphs)

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') {
      validateKbdChildren(children)
    }
  }, [children])

  if (children !== undefined && typeof children !== 'string') {
    if (keyValue === undefined) return <KbdRoot {...rest}>{children}</KbdRoot>
    const { label } = resolve(keyValue.trim())
    if (!isNonEmptyString(label)) return <KbdRoot {...rest}>{children}</KbdRoot>
    // 元素内容无法与 label 比对——有 keyValue 即给 title
    return (
      <KbdRoot {...rest}>
        <KeyLabel {...partAttrs.keyLabel} title={label}>
          {children}
        </KeyLabel>
      </KbdRoot>
    )
  }

  const identity = (keyValue ?? children ?? '').trim()
  const { display, label } = resolve(identity)
  const shown = children ?? display
  if (!isNonEmptyString(shown)) return null
  return (
    <KbdRoot {...rest}>
      {label === shown ? (
        shown
      ) : (
        <KeyLabel {...partAttrs.keyLabel} title={label}>
          {shown}
        </KeyLabel>
      )}
    </KbdRoot>
  )
}

Kbd.displayName = 'Kbd'
