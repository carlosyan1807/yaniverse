type ChipComponent = typeof ChipRoot & {
  Root: typeof ChipRoot
  Label: typeof ChipLabel
  CloseTrigger: typeof ChipCloseTrigger
  displayName?: string | undefined
}

import { ChipCloseTrigger } from './chip-close-trigger.tsx'
import { ChipLabel } from './chip-label.tsx'
import { ChipRoot } from './chip-root.tsx'

export const Chip: ChipComponent = Object.assign(
  ChipRoot,
  {
    Root: ChipRoot,
    Label: ChipLabel,
    CloseTrigger: ChipCloseTrigger,
  },
  { displayName: 'Chip' },
)

export { type ChipCloseTriggerProps } from './chip-close-trigger.tsx'
export { type ChipLabelProps } from './chip-label.tsx'
export { type ChipRootProps, type ChipRootProps as ChipProps } from './chip-root.tsx'
export { type ChipTranslations } from './translations.ts'

export { ChipCloseTrigger, ChipLabel, ChipRoot }
