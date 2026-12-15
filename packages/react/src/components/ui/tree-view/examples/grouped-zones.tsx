import { TreeView } from '@yaniverse/react/components'

import { collection, fileRow } from './shared.tsx'

export default function Example() {
  return (
    <TreeView collection={collection} className="w-64 text-sm">
      <TreeView.Label>文件树</TreeView.Label>
      <TreeView.Tree>
        {/* biome-ignore lint/a11y/useSemanticElements: role=tree 只认 treeitem/group 子级，fieldset 非法 */}
        <div role="group">
          <span>依赖目录</span>
          <div>
            <TreeView.Node nodeIds={['node_modules']} indentGuide={<TreeView.BranchIndentGuide />} render={fileRow} />
          </div>
        </div>
        {/* biome-ignore lint/a11y/useSemanticElements: 同上 */}
        <div role="group">
          <span>源码</span>
          <div>
            <TreeView.Node nodeId="src" indentGuide={<TreeView.BranchIndentGuide />} render={fileRow} />
          </div>
        </div>
        {/* biome-ignore lint/a11y/useSemanticElements: 同上 */}
        <div role="group">
          <span>根目录散件</span>
          <div>
            {/* 多节点：nodeIds 一次提名四棵叶子子树，render 只写一份 */}
            <TreeView.Node
              nodeIds={['.gitignore', 'package.json', 'readme.md', 'tsconfig.json']}
              indentGuide={<TreeView.BranchIndentGuide />}
              render={fileRow}
            />
          </div>
        </div>
      </TreeView.Tree>
    </TreeView>
  )
}
