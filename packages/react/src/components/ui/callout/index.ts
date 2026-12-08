type CalloutComponent = typeof CalloutTarget & {
  Root: typeof CalloutRoot
  Indicator: typeof CalloutIndicator
  Content: typeof CalloutContent
  Title: typeof CalloutTitle
  Description: typeof CalloutDescription
  Actions: typeof CalloutActions
  displayName?: string | undefined
}

import { Callout as CalloutTarget } from './callout.tsx'
import { CalloutActions } from './callout-actions.tsx'
import { CalloutContent } from './callout-content.tsx'
import { CalloutDescription } from './callout-description.tsx'
import { CalloutIndicator } from './callout-indicator.tsx'
import { CalloutRoot } from './callout-root.tsx'
import { CalloutTitle } from './callout-title.tsx'

/** Callout 单套公共面：完全体 + 部件 dot 键（`Callout.Title` / `Callout.Indicator` / …）。 */
export const Callout: CalloutComponent = Object.assign(CalloutTarget, {
  Root: CalloutRoot,
  Indicator: CalloutIndicator,
  Content: CalloutContent,
  Title: CalloutTitle,
  Description: CalloutDescription,
  Actions: CalloutActions,
})

export { type CalloutProps } from './callout.tsx'
export { type CalloutActionsProps } from './callout-actions.tsx'
export { type CalloutContentProps } from './callout-content.tsx'
export { type CalloutDescriptionProps } from './callout-description.tsx'
export { type CalloutIndicatorProps } from './callout-indicator.tsx'
export { type CalloutRootProps } from './callout-root.tsx'
export { type CalloutTitleProps } from './callout-title.tsx'

export { CalloutActions, CalloutContent, CalloutDescription, CalloutIndicator, CalloutRoot, CalloutTitle }
