// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ItemContent } from '../../item-content/index.ts'
import { createTreeCollection, TreeView } from '../index.ts'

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

const part = (container: HTMLElement, scope: string, partName: string) =>
  container.querySelector(`[data-${scope}-${partName}]`)

describe('tree row assembly（解封装：库给零件，应用层装配）', () => {
  it('IC 范式：checkbox 进 before 道 + 图标进 leading + 文案进 Title', () => {
    const { container } = render(
      <TreeView collection={collection}>
        <TreeView.Tree>
          <TreeView.Node
            nodeId="pkg.json"
            render={({ node }) => (
              <TreeView.Item>
                <TreeView.NodeIndicator />
                <ItemContent before={<TreeView.NodeCheckbox aria-label="选" />} leading={<i data-testid="icon" />}>
                  {node.name}
                </ItemContent>
              </TreeView.Item>
            )}
          />
        </TreeView.Tree>
      </TreeView>,
    )
    const before = part(container, 'item-content', 'before')
    expect(before?.querySelector('[data-part="node-checkbox"]')).not.toBeNull()
    expect(part(container, 'item-content', 'leading')?.querySelector('[data-testid="icon"]')).not.toBeNull()
    expect(part(container, 'item-content', 'title')?.textContent).toBe('package.json')
  })

  it('ark Text 件仍可作裸文本宿主（IC 之外的轻量路）', () => {
    const { container } = render(
      <TreeView collection={collection}>
        <TreeView.Tree>
          <TreeView.Node
            nodeId="pkg.json"
            render={({ node }) => (
              <TreeView.Item>
                <TreeView.ItemText>{node.name}</TreeView.ItemText>
              </TreeView.Item>
            )}
          />
        </TreeView.Tree>
      </TreeView>,
    )
    expect(container.querySelector('[data-part="item-text"]')?.textContent).toBe('package.json')
  })

  it('branch 行：Trigger + IC + Indicator 三直子并列', () => {
    const { container } = render(
      <TreeView collection={collection}>
        <TreeView.Tree>
          <TreeView.Node
            nodeId="src"
            render={({ node, nodeState }) =>
              nodeState.isBranch ? (
                <TreeView.BranchControl>
                  <TreeView.NodeIndicator />
                  <TreeView.BranchTrigger />
                  <ItemContent leading={<i data-testid="folder" />}>{node.name}</ItemContent>
                </TreeView.BranchControl>
              ) : (
                <TreeView.Item>
                  <ItemContent>{node.name}</ItemContent>
                </TreeView.Item>
              )
            }
          />
        </TreeView.Tree>
      </TreeView>,
    )
    const control = container.querySelector('[data-part="branch-control"]')
    expect(control?.querySelector('[data-part="branch-trigger"]')).not.toBeNull()
    expect(control?.querySelector('[data-item-content-root]')).not.toBeNull()
    expect(control?.querySelector('[data-tree-view-node-indicator]')).not.toBeNull()
  })
})
