import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type EditableVariantProps = VariantProps<typeof editableRecipe>
export type EditableParts = RecipeParts<typeof editableRecipe>

export const editableRecipe = tv({
  defaultVariants: {},
  slots: {
    root: 'flex flex-col gap-1',
    label: 'text-sm font-medium text-ink',
    area: 'inline-flex items-center',
    input: 'rounded-md border border-edge bg-surface px-2 py-1 text-ink outline-none',
    preview: ['rounded-md px-2 py-1 text-ink hover:bg-surface', focusRing.pseudo.default],
    control: 'flex items-center gap-1',
    editTrigger: ['rounded-md p-1 text-ink-dim hover:text-ink', focusRing.pseudo.tight],
    submitTrigger: ['rounded-md p-1 text-on-success hover:bg-success-surface', focusRing.pseudo.tight],
    cancelTrigger: ['rounded-md p-1 text-on-danger hover:bg-danger-surface', focusRing.pseudo.tight],
  },
  variants: {},
})
