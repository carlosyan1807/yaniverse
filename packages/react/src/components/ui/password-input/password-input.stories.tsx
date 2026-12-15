import { expect, within } from 'storybook/test'

import { PasswordInput } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AssemblyExample from './examples/assembly.tsx'
import BasicExample from './examples/basic.tsx'
import RoundedExample from './examples/rounded.tsx'
import SizesExample from './examples/sizes.tsx'
import StatesExample from './examples/states.tsx'
import SugarExample from './examples/sugar.tsx'
import ValidationExample from './examples/validation.tsx'
import VariantsExample from './examples/variants.tsx'
import VisibilityExample from './examples/visibility.tsx'

const meta = preview.meta({
  component: PasswordInput,
  args: { label: '密码', defaultValue: 'iampassword', placeholder: '请输入密码', className: 'w-64' },
})

export const Basic = meta.story({ render: BasicExample })
export const Sizes = meta.story({ render: SizesExample })
export const Variants = meta.story({ render: VariantsExample })
export const Rounded = meta.story({ render: RoundedExample })
export const Sugar = meta.story({
  render: SugarExample,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // eye 已迁 trailing 文档流：无 absolute 浮层，trigger 为盒内普通子件
    await expect(canvas.getByLabelText('密码')).toBeInTheDocument()
    await expect(canvas.getByLabelText('带前置装饰')).toBeInTheDocument()
  },
})
export const Assembly = meta.story({ render: AssemblyExample })
export const States = meta.story({ render: StatesExample })
export const Visibility = meta.story({ render: VisibilityExample })
export const Validation = meta.story({ render: ValidationExample })
