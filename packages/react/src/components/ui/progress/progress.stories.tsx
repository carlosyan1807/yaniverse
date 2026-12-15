import { expect, fireEvent, within } from 'storybook/test'

import { progressRecipe } from '@yaniverse/design/recipes'

import { Progress } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'
import { getKeys } from '#/stories/utils.ts'

import LinearBasicExample from './examples/linear-basic.tsx'
import LinearIndeterminateExample from './examples/linear-indeterminate.tsx'
import LinearIntentsExample from './examples/linear-intents.tsx'
import LinearOnValueChangeExample from './examples/linear-on-value-change.tsx'
import LinearRoundedExample from './examples/linear-rounded.tsx'
import LinearSizesExample from './examples/linear-sizes.tsx'
import LinearStripedExample from './examples/linear-striped.tsx'
import LinearWithValueTextExample from './examples/linear-with-value-text.tsx'
import LinearWithViewExample from './examples/linear-with-view.tsx'

const intentOptions = getKeys(progressRecipe.variants.intent)

const meta = preview.meta({
  title: 'Components/Ui/Progress/Linear',
  component: Progress,
})

export const Basic = meta.story({ args: { value: 40 }, render: LinearBasicExample })
export const Intents = meta.story({ render: LinearIntentsExample })
export const Sizes = meta.story({ render: LinearSizesExample })
export const Rounded = meta.story({ render: LinearRoundedExample })
export const Striped = meta.story({ render: LinearStripedExample })
export const Indeterminate = meta.story({
  args: { value: null },
  render: LinearIndeterminateExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // zag progressbarProps 落 Track（connect 实证），意图矩阵 6 实例——全量断言（存量 getByRole 单取误用修正）
    const bars = canvas.getAllByRole('progressbar')
    await expect(bars.length).toBe(intentOptions.length)
    for (const bar of bars) {
      await expect(bar).toHaveAttribute('data-state', 'indeterminate')
    }
  },
})
export const WithValueText = meta.story({ render: LinearWithValueTextExample })
export const WithView = meta.story({ render: LinearWithViewExample })
export const OnValueChange = meta.story({
  args: { value: 0 },
  render: LinearOnValueChangeExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const root = canvas.getByRole('progressbar')
    const range = root.querySelector('[data-scope="progress"][data-part="range"]')
    await expect(range).not.toBeNull()

    // 拖动滑块到 80，验证值变化
    const slider = canvas.getByLabelText('进度值') as HTMLInputElement
    fireEvent.change(slider, { target: { value: '80' } })
    await expect(slider.value).toBe('80')

    // onValueChange 改 Progress 后，progress 范围应被更新（aria-valuenow 反映）
    await new Promise((resolve) => setTimeout(resolve, 0))
    await expect(root).toHaveAttribute('aria-valuenow', '80')
  },
})
