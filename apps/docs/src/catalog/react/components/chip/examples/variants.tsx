import type { ChipRootProps } from '@yaniverse/react/components'
import { Chip } from '@yaniverse/react/components'

/**
 * Chip 的变体矩阵舞台。
 *
 * 四个轴全部作用在根组件上，`{...props}` 展开让 VariantControls 直接注入当前轴值——
 * 新的组件只要照着这个形态写，把根组件的 props 全量展开即可。
 */
export default function ChipVariants(props: ChipRootProps) {
  return (
    <Chip {...props}>
      <Chip.Label>预览标签</Chip.Label>
      <Chip.CloseTrigger />
    </Chip>
  )
}
