import type { JsonTreeViewProps } from '@yaniverse/react/components'
import { JsonTreeView } from '@yaniverse/react/components'

const data = {
  name: 'yaniverse',
  version: 1,
  tags: ['start', 'react', 'prisma'],
  nested: { enabled: true, count: 3 },
}

export default function Example(props: JsonTreeViewProps) {
  return (
    <JsonTreeView {...props} data={data} defaultExpandedDepth={2}>
      <JsonTreeView.Tree />
    </JsonTreeView>
  )
}
