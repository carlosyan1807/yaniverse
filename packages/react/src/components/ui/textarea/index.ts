type TextareaComponent = typeof TextareaTarget & {
  Root: typeof TextareaRoot
  Label: typeof TextareaLabel
  Control: typeof TextareaControl
  Textarea: typeof TextareaTextarea
  CopyTrigger: typeof TextareaCopyTrigger
  Count: typeof TextareaCount
  displayName?: string | undefined
}

import { Textarea as TextareaTarget } from './textarea.tsx'
import { TextareaControl } from './textarea-control.tsx'
import { TextareaCopyTrigger } from './textarea-copy-trigger.tsx'
import { TextareaCount } from './textarea-count.tsx'
import { TextareaLabel } from './textarea-label.tsx'
import { TextareaRoot } from './textarea-root.tsx'
import { TextareaTextarea } from './textarea-textarea.tsx'

/**
 * Textarea 单套公共面：完全体（单节点开箱，`<Textarea label="…" />`）+ 部件 dot 键
 * （`<Textarea.Root><Textarea.Control><Textarea.Textarea /><Textarea.CopyTrigger />
 * <Textarea.Count /></Textarea.Control></Textarea.Root>`，id 经行为上下文互通）。
 */
export const Textarea: TextareaComponent = Object.assign(TextareaTarget, {
  Root: TextareaRoot,
  Label: TextareaLabel,
  Control: TextareaControl,
  Textarea: TextareaTextarea,
  CopyTrigger: TextareaCopyTrigger,
  Count: TextareaCount,
})

export { type TextareaProps } from './textarea.tsx'
export { type TextareaControlProps } from './textarea-control.tsx'
export { type TextareaCopyTriggerProps } from './textarea-copy-trigger.tsx'
export { type TextareaCountProps } from './textarea-count.tsx'
export { type TextareaLabelProps } from './textarea-label.tsx'
export { type TextareaRootProps } from './textarea-root.tsx'
export { type TextareaTextareaProps } from './textarea-textarea.tsx'
export { type TextareaTranslations } from './translations.ts'

export { TextareaControl, TextareaCopyTrigger, TextareaCount, TextareaLabel, TextareaRoot, TextareaTextarea }
