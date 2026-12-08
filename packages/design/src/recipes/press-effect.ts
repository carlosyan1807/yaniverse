import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type PressEffectVariantProps = VariantProps<typeof pressEffectRecipe>
export type PressEffectParts = RecipeParts<typeof pressEffectRecipe>

/**
 * 径向渐变实色截止（65% 处仍为 currentColor 实色，之外羽化至透明）。
 *
 * design ↔ react 的共享常量（单一事实来源 + parity test 锁）：
 * recipe 渐变止点字面量必须与此值一致（Tailwind 静态扫描，类名不可运行时拼接）；
 * 径向几何（`effects/radial.ts`）引用它做羽化补偿，保证实色核心包络到最远角。
 */
export const RIPPLE_SOLID_STOP = 0.65

export const pressEffectRecipe = tv({
  defaultVariants: { effect: 'ripple' },
  slots: {
    root: ['pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]', 'forced-colors:hidden'],
    layer: ['pointer-events-none absolute z-1 opacity-0', 'transition-opacity will-change-transform'],
  },
  variants: {
    /** 按压效果类型，控制扩散形态与明暗节拍。 */
    effect: {
      ripple: {
        layer: [
          'rounded-full bg-[radial-gradient(closest-side,currentColor_65%,transparent_100%)]',
          'duration-200',
          'data-[press=true]:opacity-16 data-[press=true]:duration-75',
        ],
      },
      ring: {
        layer: [
          'rounded-full border-2 border-current',
          'duration-300',
          'data-[press=true]:opacity-70 data-[press=true]:duration-100',
        ],
      },
      dim: {
        layer: [
          'inset-0 rounded-[inherit] bg-current',
          'duration-200',
          'data-[press=true]:opacity-10 data-[press=true]:duration-100',
        ],
      },
      bar: {
        layer: [
          'bottom-0 left-0 h-0.5 rounded-full bg-current',
          'duration-200',
          'data-[press=true]:opacity-60 data-[press=true]:duration-100',
        ],
      },
    },
  },
})
