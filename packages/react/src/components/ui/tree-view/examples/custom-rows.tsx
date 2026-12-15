import type { TreeViewProps } from '@yaniverse/react/components'
import { TreeView } from '@yaniverse/react/components'

import type { TreeNode } from './shared.tsx'
import { actionRow } from './shared.tsx'

export default function Example(props: TreeViewProps<TreeNode>) {
  return (
    <TreeView {...props} className="w-72 text-sm">
      <TreeView.Label>文件树</TreeView.Label>
      <TreeView.Tree>
        <TreeView.Node indentGuide={<TreeView.BranchIndentGuide />} render={actionRow} />
      </TreeView.Tree>
    </TreeView>
  )
}
