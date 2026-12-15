import type { TreeViewProps } from '@yaniverse/react/components'
import { TreeView } from '@yaniverse/react/components'

import type { TreeNode } from './shared.tsx'
import { fileRow } from './shared.tsx'

export default function Example(props: TreeViewProps<TreeNode>) {
  return (
    <div className="flex items-start gap-8">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <TreeView key={size} {...props} size={size} className="w-56">
          <TreeView.Label>{size}</TreeView.Label>
          <TreeView.Tree>
            <TreeView.Node indentGuide={<TreeView.BranchIndentGuide />} render={fileRow} />
          </TreeView.Tree>
        </TreeView>
      ))}
    </div>
  )
}
