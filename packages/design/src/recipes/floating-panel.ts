import { focusRing } from '../presets/index.ts'
import type { VariantProps } from '../styling.ts'
import { tv } from '../styling.ts'
import type { RecipeParts } from './types.ts'

export type FloatingPanelVariantProps = VariantProps<typeof floatingPanelRecipe>
export type FloatingPanelParts = RecipeParts<typeof floatingPanelRecipe>

/** 空壳 recipe：slots 键 = anatomy parts 全集，暂无样式 */
export const floatingPanelRecipe = tv({
  slots: {
    root: '',
    body: '',
    closeTrigger: focusRing.pseudo.tight,
    content: '',
    control: '',
    // 拖拽/缩放是纯指针手柄（无键盘焦点），不加焦点环
    dragTrigger: '',
    header: '',
    positioner: '',
    resizeTrigger: '',
    stageTrigger: focusRing.pseudo.tight,
    title: '',
    trigger: focusRing.pseudo.default,
  },
})
