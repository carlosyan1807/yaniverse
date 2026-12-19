'use client'

import type { ReactElement, ReactNode } from 'react'
import { isValidElement } from 'react'

import { withoutAsChild } from '#/components/shared/index.ts'

import { PasswordInputLeading } from './password-input-leading.tsx'
import { PasswordInputTrailing } from './password-input-trailing.tsx'
import { PasswordInputVisibilityTrigger } from './password-input-visibility-trigger.tsx'
import type { InputProps, RootProps } from './primitives.ts'
import { Control, Input, Label, Root } from './primitives.ts'

export interface PasswordInputProps
  extends Omit<RootProps, 'children' | 'onChange' | 'onBlur' | 'asChild'>,
    Pick<InputProps, 'placeholder' | 'value' | 'defaultValue' | 'onChange' | 'onBlur'> {
  label?: ReactNode | undefined
  /** 前置装饰；为 null 或 undefined 时不渲染。 */
  leading?: ReactNode | undefined
  /** 后置装饰；为 null 或 undefined 时不渲染。 */
  trailing?: ReactNode | undefined
  /**
   * 是否显示可见性切换按钮
   * @defaultValue `true`
   */
  visibilityTrigger?: boolean | ReactElement
}

/**
 * 组合标签、前后缀与可见性切换。
 *
 * @element div
 */

export function PasswordInput(props: PasswordInputProps) {
  const {
    label,
    placeholder,
    value,
    defaultValue,
    onChange,
    onBlur,
    leading,
    trailing,
    visibilityTrigger = true,
    ...rest
  } = withoutAsChild(props)
  return (
    <Root {...rest}>
      {label && <Label>{label}</Label>}
      <Control>
        {leading != null && <PasswordInputLeading>{leading}</PasswordInputLeading>}
        <Input
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          onBlur={onBlur}
        />
        {visibilityTrigger &&
          (isValidElement(visibilityTrigger) ? (
            <PasswordInputVisibilityTrigger>{visibilityTrigger}</PasswordInputVisibilityTrigger>
          ) : (
            <PasswordInputVisibilityTrigger />
          ))}
        {trailing != null && <PasswordInputTrailing>{trailing}</PasswordInputTrailing>}
      </Control>
    </Root>
  )
}

PasswordInput.displayName = 'PasswordInput'
