import type { TreeViewNodeProps } from '@yaniverse/react/components'
import {
  Badge,
  createTreeCollection,
  IconFile,
  IconFolder,
  IconFolderOpen,
  ItemContent,
  TreeView,
} from '@yaniverse/react/components'

export interface TreeNode {
  id: string
  name: string
  disabled?: boolean
  children?: TreeNode[]
}

export const collection = createTreeCollection<TreeNode>({
  nodeToValue: (node) => node.id,
  nodeToString: (node) => node.name,
  rootNode: {
    id: 'ROOT',
    name: '',
    children: [
      {
        id: 'node_modules',
        name: 'node_modules',
        children: [
          { id: 'node_modules/storybook', name: 'storybook' },
          { id: 'node_modules/tailwindcss', name: 'tailwindcss' },
          {
            id: 'node_modules/@types',
            name: '@types',
            children: [
              { id: 'node_modules/@types/react', name: 'react' },
              { id: 'node_modules/@types/react-dom', name: 'react-dom' },
            ],
          },
        ],
      },
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'src/app.tsx', name: 'app.tsx' },
          { id: 'src/index.ts', name: 'index.ts' },
        ],
      },
      { id: '.gitignore', name: '.gitignore', disabled: true },
      { id: 'package.json', name: 'package.json' },
      { id: 'readme.md', name: 'README.md' },
      { id: 'tsconfig.json', name: 'tsconfig.json' },
    ],
  },
})

/**
 * 标准行装配（ItemContent 范式）：branch = Trigger（开合）+ IC（内容）+ Indicator
 * （选中底）；leaf = IC + Indicator。IC 前区统一：checkbox 进 `before` 道（定宽列，
 * 缺道行自动补偿对齐），图标进 `leading` 饰件槽。
 */
export function fileRow(
  { node, nodeState }: Parameters<TreeViewNodeProps<TreeNode>['render']>[0],
  opts?: { checkbox?: boolean; description?: boolean },
) {
  const icon = nodeState.expanded ? <IconFolderOpen /> : <IconFolder />
  const before = opts?.checkbox ? <TreeView.NodeCheckbox aria-label={`选择 ${node.name}`} /> : undefined
  const leading = nodeState.isBranch ? icon : <IconFile />
  const description = opts?.description ? node.id : undefined
  return nodeState.isBranch ? (
    <TreeView.BranchControl>
      <TreeView.NodeIndicator />
      <TreeView.BranchTrigger />
      <ItemContent before={before} leading={leading} description={description}>
        {node.name}
      </ItemContent>
    </TreeView.BranchControl>
  ) : (
    <TreeView.Item>
      <TreeView.NodeIndicator />
      <ItemContent before={before} leading={leading} description={description}>
        {node.name}
      </ItemContent>
    </TreeView.Item>
  )
}

/**
 * 异构行装配（裸 div 自理范式）：行内 badge + 行尾操作区。裸行不参与边道对齐——
 * 本故事全行同构故无错位；与 IC 行混排时错位是调用方责任（见 ItemContent 混排契约）。
 */
export function actionRow({ node, nodeState }: Parameters<TreeViewNodeProps<TreeNode>['render']>[0]) {
  const icon = nodeState.isBranch ? nodeState.expanded ? <IconFolderOpen /> : <IconFolder /> : <IconFile />
  const body = (
    <div className="flex min-w-0 flex-1 items-center gap-2">
      <span className="shrink-0">{icon}</span>
      <span className="min-w-0 flex-1 truncate">{node.name}</span>
      {nodeState.isBranch && <Badge size="sm">dir</Badge>}
      <button type="button" aria-label={`更多操作 ${node.name}`} className="shrink-0 opacity-60 hover:opacity-100">
        …
      </button>
    </div>
  )
  return nodeState.isBranch ? (
    <TreeView.BranchControl>
      <TreeView.NodeIndicator />
      <TreeView.BranchTrigger />
      {body}
    </TreeView.BranchControl>
  ) : (
    <TreeView.Item>
      <TreeView.NodeIndicator />
      {body}
    </TreeView.Item>
  )
}
