import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type InputGroupVariantProps = VariantProps<typeof inputGroupRecipe>
export type InputGroupParts = RecipeParts<typeof inputGroupRecipe>

export const inputGroupRecipe = tv({
  defaultVariants: { variant: 'outline', size: 'md', rounded: 'md' },
  slots: {
    root: [
      'group/input-group',
      'relative flex w-full min-w-0 items-center overflow-hidden',
      'outline-2 -outline-offset-1 outline-transparent',
      'transition-all',
      'has-[:is(input,textarea):disabled]:cursor-not-allowed',
      'has-[:is(input,textarea):disabled]:opacity-42',
      'has-[:is(input,textarea):focus-visible]:outline-edge-hover',
      'has-[:is(input,textarea)[aria-invalid=true]]:outline-danger',
      'has-[:is(input,textarea)[aria-invalid=true]]:outline-1',
      'has-[:is(input,textarea)[aria-invalid=true]:focus-visible]:outline-2',
    ],
    addon: [
      'flex items-center justify-center gap-1',
      'h-full text-nowrap',
      'text-sm text-ink-dim select-none',
      'data-[align=inline-start]:order-first data-[align=inline-start]:ps-2 data-[align=inline-start]:has-[>button]:ms-[-0.3rem] data-[align=inline-start]:has-[>kbd]:ms-[-0.15rem]',
      'data-[align=inline-end]:order-last data-[align=inline-end]:pe-2 data-[align=inline-end]:has-[>button]:me-[-0.3rem] data-[align=inline-end]:has-[>kbd]:me-[-0.15rem]',
      'data-[align=block-start]:order-first data-[align=block-start]:w-full data-[align=block-start]:justify-start data-[align=block-start]:p-2 data-[align=block-start]:group-has-[>input]/input-group:pt-2',
      'data-[align=block-end]:order-last data-[align=block-end]:w-full data-[align=block-end]:justify-start data-[align=block-end]:p-2 data-[align=block-end]:group-has-[>input]/input-group:pb-2',
    ],
  },
  variants: {
    /** 外框外观，控制背景与边框的组合。 */
    variant: {
      outline: {
        root: 'border border-edge bg-canvas text-ink-dim',
        addon: [
          'not-data-[align^=block-]:bg-seam',
          'data-[align=inline-start]:border-e data-[align=inline-start]:border-e-edge data-[align=inline-start]:pe-2',
          'data-[align=inline-end]:border-s data-[align=inline-end]:border-s-edge data-[align=inline-end]:ps-2',
        ],
      },
      subtle: { root: 'bg-surface text-ink-dim', addon: '' },
    },
    /** 外框圆角。 */
    rounded: {
      none: { root: 'rounded-none' },
      xs: { root: 'rounded-xs' },
      sm: { root: 'rounded-sm' },
      md: { root: 'rounded-md' },
      lg: { root: 'rounded-lg' },
      xl: { root: 'rounded-xl' },
      full: { root: 'rounded-full' },
    },
    /** 尺寸，控制外框高度。 */
    size: {
      sm: { root: 'h-8' },
      md: { root: 'h-9' },
      lg: { root: 'h-10' },
    },
  },
  compoundVariants: [
    {
      class: {
        root: ['has-[>textarea]:h-auto', 'has-[>[data-align^=block-]]:h-auto', 'has-[>[data-align^=block-]]:flex-col'],
      },
    },
  ],
})
