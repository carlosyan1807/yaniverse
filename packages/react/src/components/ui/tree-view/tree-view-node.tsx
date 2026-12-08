'use client'

import type { ReactElement, ReactNode } from 'react'

import { splitProps } from '#/utils/split-props.ts'
import { warning } from '#/utils/warning.ts'

import type { BranchContentProps, BranchProps, TreeNode, TreeViewNodeState } from './primitives.ts'
import { Branch, BranchContent, TreeViewNodeContext, TreeViewNodeProvider, useTreeViewContext } from './primitives.ts'

export interface TreeViewNodeRenderProps<T = TreeNode> {
  node: T
  indexPath: number[]
  nodeState: TreeViewNodeState
}

export interface TreeViewNodeProps<T = TreeNode> extends BranchProps {
  indentGuide?: ReactElement | undefined
  render: (props: TreeViewNodeRenderProps<T>) => ReactNode
  branchContentProps?: BranchContentProps
  /**
   * 单节点入口：`undefined`（且未传 `nodeIds`）= rootNode 顶层全量（默认，文件树主路径）；
   * `string` = 只渲染该 collection 节点的子树（分区壳内单成员 / 目录头下挂载）。
   *
   * 与 `nodeIds` 是同语义两形态（单值语法糖）；同传时 `nodeIds` 优先。
   *
   * - 未命中（id 不在 collection）= warn + 跳过，不抛——引用滞后数据是合法时序
   * - 深层合法（collection 无分区概念，任意节点都可作子树根）；promote 成本
   *   （缩进重置 + 父脉络不在 DOM）warn 指名 depth
   * - 同数组提名重复 = 静默去重；跨实例重复 = 应用契约（DOM↔collection 1:1）不拦
   */
  nodeId?: string | undefined
  /**
   * 多节点入口：渲染提名的多棵子树（**分区壳内多成员**的主路径）——app 只写**一份**
   * render，N 棵子树共用（递归分派同构）。
   *
   * - DOM 序 = 提名序（与 `SidebarNav.groups` 一致，非 collection 序）
   * - 集合语义是分区形态的诚实表达：一个组就是多个成员，无单值替代
   * - 同数组重复静默去重；未命中/promote warn 同 `nodeId`；跨实例重复 = 应用契约不拦
   *   （分派器产出的 Node 由构造保证不相交；手写多 Node 同 1:1 渲染契约层）
   */
  nodeIds?: readonly string[] | undefined
}

/**
 * 树节点入口，不渲染固定元素。按节点类型渲染分支容器或节点内容，默认从根节点开始。
 *
 * @element none
 */
export function TreeViewNode<T extends TreeNode = TreeNode>(props: TreeViewNodeProps<T>): ReactNode {
  const [{ render, indentGuide, branchContentProps, nodeId, nodeIds }, branchProps] = splitProps(props, [
    'render',
    'indentGuide',
    'branchContentProps',
    'nodeId',
    'nodeIds',
  ])
  const tree = useTreeViewContext()

  const renderNode = (node: T, indexPath: number[]) => (
    <TreeViewNodeProvider key={indexPath.join('.')} node={node} indexPath={indexPath}>
      <TreeViewNodeContext>
        {(nodeState) => {
          if (nodeState.isBranch) {
            return (
              <Branch {...branchProps}>
                {render({ node, indexPath, nodeState })}
                <BranchContent {...branchContentProps}>
                  {indentGuide}
                  {tree.collection
                    .getNodeChildren(node)
                    .map((child, index) => renderNode(child as T, [...indexPath, index]))}
                </BranchContent>
              </Branch>
            )
          } else {
            return render({ node, indexPath, nodeState })
          }
        }}
      </TreeViewNodeContext>
    </TreeViewNodeProvider>
  )

  // 入口解算三条路径：nodeIds 多棵 > nodeId 单棵 > 缺省顶层全量。
  // resolve 走真实 indexPath（getIndexPath+at——臆造路径会撞 provider 的 getNodeState
  // 走查，getChildren(undefined) 抛）。
  // 同数组提名重复 = 静默去重（input 规范化，非 warn——D-4 收敛 warn 只两类：未命中/promote）；
  // 跨实例重复提名不在本层检测：SidebarNav 分派器由构造保证不相交，裸引擎手写多 Node
  // 属应用契约（DOM↔collection 1:1，与 asChild 语义同层——见 KB components/sidebar 渲染契约）
  const ids = nodeIds ?? (nodeId !== undefined ? [nodeId] : undefined)
  if (!ids) {
    return tree.collection
      .getNodeChildren(tree.collection.rootNode)
      .map((node, index) => renderNode(node as T, [index]))
  }

  const entries: Array<{ node: T; indexPath: number[] }> = []
  for (const id of new Set(ids)) {
    const indexPath = tree.collection.getIndexPath(id)
    const node = indexPath ? tree.collection.at(indexPath) : undefined
    if (!indexPath || !node) {
      warning('TreeViewNode', `collection 中找不到节点：${id}`)
      continue
    }
    if (indexPath.length > 1) {
      warning('TreeViewNode', `从深度 ${indexPath.length} 提升：${id}（缩进重置，DOM 中丢失父级上下文）`)
    }
    entries.push({ node, indexPath })
  }
  return entries.map(({ node, indexPath }) => renderNode(node, indexPath))
}

TreeViewNode.displayName = 'TreeViewNode'
