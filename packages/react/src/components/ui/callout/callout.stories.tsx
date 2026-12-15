import { Callout } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import AccentsExample from './examples/accents.tsx'
import ActionsExample from './examples/actions.tsx'
import BasicExample from './examples/basic.tsx'
import CustomContentExample from './examples/custom-content.tsx'
import IndicatorExample from './examples/indicator.tsx'
import VariantsExample from './examples/variants.tsx'

const meta = preview.meta({
  component: Callout,
  args: { title: '这是 Callout 标题', description: '这是 Callout 的具体描述。' },
})

export const Basic = meta.story({ args: { intent: 'info' }, render: BasicExample })
export const Variants = meta.story({ render: VariantsExample, parameters: { layout: 'padded' } })
export const Indicator = meta.story({ render: IndicatorExample })
export const Actions = meta.story({ args: { intent: 'danger' }, render: ActionsExample })
export const CustomContent = meta.story({ render: CustomContentExample })
export const Accents = meta.story({ render: AccentsExample })
