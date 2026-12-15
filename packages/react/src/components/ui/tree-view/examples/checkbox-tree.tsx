import type { TreeViewProps } from '@yaniverse/react/components'
import { TreeView } from '@yaniverse/react/components'

import type { TreeNode } from './shared.tsx'
import { fileRow } from './shared.tsx'

export default function Example(props: TreeViewProps<TreeNode>) {
  return (
    <TreeView {...props} className="w-64 text-sm" defaultCheckedValue={[]}>
      <TreeView.Label>文件树</TreeView.Label>
      <TreeView.Tree>
        <TreeView.Node indentGuide={<TreeView.BranchIndentGuide />} render={(p) => fileRow(p, { checkbox: true })} />
      </TreeView.Tree>
    </TreeView>
  )
}
