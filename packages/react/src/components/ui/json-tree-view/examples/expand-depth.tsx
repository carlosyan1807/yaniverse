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
    <>
      {[0, 1, 3].map((depth) => (
        <JsonTreeView key={depth} {...props} data={data} defaultExpandedDepth={depth}>
          <JsonTreeView.Tree />
        </JsonTreeView>
      ))}
    </>
  )
}
