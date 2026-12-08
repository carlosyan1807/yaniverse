import { focusRing, intent } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type LinkVariantProps = VariantProps<typeof linkRecipe>
export type LinkParts = RecipeParts<typeof linkRecipe>

export const linkRecipe = tv({
  defaultVariants: { intent: 'text', underline: 'hover', decoration: 'solid' },
  slots: {
    root: ['inline-flex items-center gap-1 font-medium transition-colors', focusRing.pseudo.default],
    indicator: 'inline-flex shrink-0 opacity-70',
  },
  variants: {
    /** 语义意图，控制链接文字颜色。 */
    intent: {
      text: { root: 'text-ink' },
      muted: { root: 'text-ink-dim' },
      brand: { root: intent.link.primary },
      primary: { root: intent.link.primary },
      success: { root: intent.link.success },
      warning: { root: intent.link.warning },
      danger: { root: intent.link.danger },
      info: { root: intent.link.info },
    },
    /** 下划线出现时机。 */
    underline: {
      hover: { root: 'underline-offset-4 hover:underline' },
      always: { root: 'underline underline-offset-4' },
      none: { root: 'no-underline' },
    },
    /** 下划线线条样式。 */
    decoration: {
      solid: { root: 'decoration-solid' },
      dotted: { root: 'decoration-dotted' },
      dashed: { root: 'decoration-dashed' },
      wavy: { root: 'decoration-wavy' },
    },
  },
})
