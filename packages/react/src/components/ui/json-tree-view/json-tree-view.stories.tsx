import { JsonTreeView } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import ExpandDepthExample from './examples/expand-depth.tsx'

const data = {
  name: 'yaniverse',
  version: 1,
  tags: ['start', 'react', 'prisma'],
  nested: { enabled: true, count: 3 },
}

const meta = preview.meta({
  component: JsonTreeView,
  args: { data },
})

export const Basic = meta.story({ render: BasicExample })
export const ExpandDepth = meta.story({ render: ExpandDepthExample })
