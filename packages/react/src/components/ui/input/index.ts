type InputComponent = typeof InputTarget & {
  Root: typeof InputRoot
  Label: typeof InputLabel
  Leading: typeof InputLeading
  Trailing: typeof InputTrailing
  Control: typeof InputControl
  Input: typeof InputInput
  ClearTrigger: typeof InputClearTrigger
  CopyTrigger: typeof InputCopyTrigger
  Count: typeof InputCount
  displayName?: string | undefined
}

import { Input as InputTarget } from './input.tsx'
import { InputClearTrigger } from './input-clear-trigger.tsx'
import { InputControl } from './input-control.tsx'
import { InputCopyTrigger } from './input-copy-trigger.tsx'
import { InputCount } from './input-count.tsx'
import { InputInput } from './input-input.tsx'
import { InputLabel } from './input-label.tsx'
import { InputLeading } from './input-leading.tsx'
import { InputRoot } from './input-root.tsx'
import { InputTrailing } from './input-trailing.tsx'

/**
 * Input 单套公共面：完全体（单节点开箱）+ 部件 dot 键
 * （默认形态 `<Input placeholder="…" />`；组合形态 `<Input.Root><Input.Control><Input.Input />…`）。
 */
export const Input: InputComponent = Object.assign(InputTarget, {
  Root: InputRoot,
  Label: InputLabel,
  Leading: InputLeading,
  Trailing: InputTrailing,
  Control: InputControl,
  Input: InputInput,
  ClearTrigger: InputClearTrigger,
  CopyTrigger: InputCopyTrigger,
  Count: InputCount,
})

export { type InputProps } from './input.tsx'
export { type InputClearTriggerProps } from './input-clear-trigger.tsx'
export { type InputControlProps } from './input-control.tsx'
export { type InputCopyTriggerProps } from './input-copy-trigger.tsx'
export { type InputCountProps } from './input-count.tsx'
export { type InputInputProps } from './input-input.tsx'
export { type InputLabelProps } from './input-label.tsx'
export { type InputLeadingProps } from './input-leading.tsx'
export { type InputRootProps } from './input-root.tsx'
export { type InputTrailingProps } from './input-trailing.tsx'
export { type InputTranslations } from './translations.ts'

export {
  InputClearTrigger,
  InputControl,
  InputCopyTrigger,
  InputCount,
  InputInput,
  InputLabel,
  InputLeading,
  InputRoot,
  InputTrailing,
}
