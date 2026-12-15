import { expect, within } from 'storybook/test'

import { Field } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import HorizontalExample from './examples/horizontal.tsx'

const meta = preview.meta({
  component: Field,
})

export const Basic = meta.story({ render: BasicExample })
export const Horizontal = meta.story({
  render: HorizontalExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // 横版定位收进 recipe 根：有无 label，控件一律第二列
    for (const placeholder of ['you@example.com', '无标签也钉第二列']) {
      // 作用对象 = field root 的直系子（recipe 的 *:not(label) 选择器语义）；input 组件根是隔层孙元素
      const fieldRoot = canvas
        .getByPlaceholderText(placeholder)
        .closest('[data-scope="field"][data-part="root"]') as HTMLElement
      const targets = Array.from(fieldRoot.children).filter(
        (child) => !(child.getAttribute('data-scope') === 'field' && child.getAttribute('data-part') === 'label'),
      )
      await expect(targets.length).toBeGreaterThan(0)
      for (const target of targets) {
        await expect(getComputedStyle(target).gridColumnStart).toBe('2')
      }
    }
  },
})
