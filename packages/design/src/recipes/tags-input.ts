import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type TagsInputVariantProps = VariantProps<typeof tagsInputRecipe>
export type TagsInputParts = RecipeParts<typeof tagsInputRecipe>

export const tagsInputRecipe = tv({
  defaultVariants: {},
  slots: {
    root: 'flex flex-col gap-1',
    label: 'text-sm font-medium text-ink',
    control: 'flex flex-wrap items-center gap-1.5 rounded-md border border-edge bg-surface px-2 py-1.5',
    input: 'min-w-24 grow bg-transparent text-ink outline-none',
    item: '',
    itemPreview: 'inline-flex items-center gap-1 rounded-md bg-ui px-2 py-0.5 text-sm',
    itemText: 'text-ink',
    itemInput: 'bg-transparent text-ink outline-none',
    itemDeleteTrigger: ['text-ink-dim hover:text-ink', focusRing.pseudo.tight],
    clearTrigger: ['text-ink-dim hover:text-ink', focusRing.pseudo.tight],
    hiddenInput: '',
  },
  variants: {},
})
