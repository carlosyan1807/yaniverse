// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { createTreeCollection, TreeView, TreeViewNode } from '../index.ts'

interface FsNode {
  id: string
  name: string
  children?: FsNode[]
}

const collection = createTreeCollection<FsNode>({
  nodeToValue: (node) => node.id,
  nodeToString: (node) => node.name,
  rootNode: {
    id: 'ROOT',
    name: '',
    children: [
      { id: 'src', name: 'src', children: [{ id: 'src/app.tsx', name: 'app.tsx' }] },
      { id: 'pkg.json', name: 'package.json' },
    ],
  },
})

function renderNode(nodeId?: string) {
  return render(
    <TreeView collection={collection}>
      <TreeView.Tree>
        <TreeViewNode
          nodeId={nodeId}
          render={({ node, nodeState }) =>
            nodeState.isBranch ? (
              // branch 行：分派器已包 Branch/BranchContent，app 只出行内容
              <span>{node.name}</span>
            ) : (
              // leaf 行：分派器原样返回 render 产物，Item part 由 app 绑
              <TreeView.Item>
                <span>{node.name}</span>
              </TreeView.Item>
            )
          }
        />
      </TreeView.Tree>
    </TreeView>,
  )
}

const count = (container: HTMLElement, part: string) => container.querySelectorAll(`[data-part="${part}"]`).length

describe('TreeViewNode nodeId entry', () => {
  it('undefined renders the full top level（默认入口）', () => {
    const { container } = renderNode()
    expect(count(container, 'branch')).toBe(1) // src（含递归子级）
    expect(count(container, 'item')).toBe(2) // pkg.json + src/app.tsx
  })

  it('single node renders only that subtree', () => {
    const { container } = renderNode('src')
    expect(count(container, 'branch')).toBe(1)
    expect(count(container, 'item')).toBe(1) // src/app.tsx 递归在内
    expect(container.textContent).toContain('app.tsx')
  })

  it('leaf node id renders the leaf alone', () => {
    const { container } = renderNode('pkg.json')
    expect(count(container, 'item')).toBe(1)
    expect(count(container, 'branch')).toBe(0)
  })

  it('unknown id warns and renders nothing（不抛）', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { container } = renderNode('nope')
    expect(container.querySelector('[data-part="item"],[data-part="branch"]')).toBeNull()
    expect(warn).toHaveBeenCalledWith('[TreeViewNode] collection 中找不到节点：nope')
    warn.mockRestore()
  })

  it('deep node id warns on promotion but renders', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { container } = renderNode('src/app.tsx')
    expect(count(container, 'item')).toBe(1)
    expect(warn).toHaveBeenCalledWith('[TreeViewNode] 从深度 2 提升：src/app.tsx（缩进重置，DOM 中丢失父级上下文）')
    warn.mockRestore()
  })
})

describe('TreeViewNode nodeIds entry（多节点提名）', () => {
  function renderNodeIds(nodeIds: readonly string[], nodeId?: string, withGuide?: boolean) {
    return render(
      <TreeView collection={collection}>
        <TreeView.Tree>
          <TreeViewNode
            nodeId={nodeId}
            nodeIds={nodeIds}
            indentGuide={withGuide ? <TreeView.BranchIndentGuide /> : undefined}
            render={({ node, nodeState }) =>
              nodeState.isBranch ? (
                <span>{node.name}</span>
              ) : (
                <TreeView.Item>
                  <span>{node.name}</span>
                </TreeView.Item>
              )
            }
          />
        </TreeView.Tree>
      </TreeView>,
    )
  }

  it('renders nominated subtrees in nomination order（DOM 序 = 提名序）', () => {
    const { container } = renderNodeIds(['pkg.json', 'src'])
    // pkg.json（直提叶子）在 src 之前；src 递归内含 app.tsx
    const values = Array.from(container.querySelectorAll('[role="treeitem"]')).map((el) =>
      el.getAttribute('data-value'),
    )
    expect(values).toEqual(['pkg.json', 'src', 'src/app.tsx'])
  })

  it('duplicate id deduped silently（input 规范化，非 warn）', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { container } = renderNodeIds(['pkg.json', 'pkg.json', 'src'])
    expect(container.querySelectorAll('[role="treeitem"][data-value="pkg.json"]').length).toBe(1)
    expect(warn).not.toHaveBeenCalled()
    warn.mockRestore()
  })

  it('nodeIds wins over nodeId when both passed（同语义两形态，数组优先）', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { container } = renderNodeIds(['pkg.json'], 'src')
    expect(container.querySelectorAll('[role="treeitem"]').length).toBe(1)
    expect(warn).not.toHaveBeenCalled()
    warn.mockRestore()
  })

  it('indentGuide carries aria-hidden（纯装饰件，a11y tree 不露 generic）', () => {
    const { container } = renderNodeIds(['src'], undefined, true)
    const guides = container.querySelectorAll('[data-part="branch-indent-guide"]')
    expect(guides.length).toBeGreaterThan(0)
    for (const guide of guides) {
      expect(guide.getAttribute('aria-hidden')).toBe('true')
    }
  })
})
