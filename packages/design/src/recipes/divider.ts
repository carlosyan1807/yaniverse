import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type DividerVariantProps = VariantProps<typeof dividerRecipe>
export type DividerParts = RecipeParts<typeof dividerRecipe>

export const dividerRecipe = tv({
  defaultVariants: {
    size: 'xs',
    variant: 'solid',
    orientation: 'horizontal',
    contentPosition: 'center',
  },
  slots: {
    root: [
      'border-edge',
      'not-empty:flex',
      'before:content-none after:content-none',
      'not-empty:before:content-[""]',
      'before:self-center before:border-inherit',
      'not-empty:after:content-[""]',
      'after:self-center after:border-inherit',
    ],
    content: 'inline-block shrink-0 grow-0 text-sm whitespace-nowrap text-ink-dim',
  },
  variants: {
    /**
     * 线条样式。
     */
    variant: {
      solid: { root: 'border-solid before:border-solid after:border-solid' },
      dashed: { root: 'border-dashed before:border-dashed after:border-dashed' },
      dotted: { root: 'border-dotted before:border-dotted after:border-dotted' },
    },
    /**
     * 方向，控制水平或垂直排布。
     */
    orientation: {
      horizontal: {
        root: [
          'w-full',
          'empty:h-(--divider-size)',
          'empty:[border-top-width:var(--divider-size)]',
          'before:w-full after:w-full',
          'before:[border-top-width:var(--divider-size)]',
          'after:[border-top-width:var(--divider-size)]',
        ],
        content: 'px-2',
      },
      vertical: {
        root: [
          'h-full',
          'empty:w-(--divider-size)',
          'empty:[border-right-width:var(--divider-size)]',
          'not-empty:flex-col',
          'before:h-full after:h-full',
          'before:[border-right-width:var(--divider-size)]',
          'after:[border-right-width:var(--divider-size)]',
        ],
        content: 'py-2',
      },
    },
    /**
     * 中缝内容相对线条的位置。
     */
    contentPosition: {
      start: '',
      center: '',
      end: '',
    },
    /**
     * 线条粗细。
     */
    size: {
      xs: { root: '[--divider-size:1px]' },
      sm: { root: '[--divider-size:2px]' },
      md: { root: '[--divider-size:3px]' },
      lg: { root: '[--divider-size:4px]' },
      xl: { root: '[--divider-size:5px]' },
    },
  },
  compoundVariants: [
    {
      orientation: 'horizontal',
      contentPosition: 'start',
      class: { root: 'before:hidden', content: 'ps-0' },
    },
    {
      orientation: 'horizontal',
      contentPosition: 'end',
      class: { root: 'after:hidden', content: 'pe-0' },
    },
    {
      orientation: 'vertical',
      contentPosition: 'start',
      class: { root: 'before:hidden', content: 'pt-0' },
    },
    {
      orientation: 'vertical',
      contentPosition: 'end',
      class: { root: 'after:hidden', content: 'pb-0' },
    },
  ],
})
