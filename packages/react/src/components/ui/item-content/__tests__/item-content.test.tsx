// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ItemContent } from '../index.ts'

describe('ItemContent', () => {
  it('children 恒进 Title 槽', () => {
    const { container } = render(<ItemContent>文档标题</ItemContent>)
    const title = container.querySelector('[data-item-content-title]')
    expect(title).not.toBeNull()
    expect(title?.textContent).toBe('文档标题')
  })

  it('description 进 Description 槽（与 children 无互斥）', () => {
    const { container } = render(<ItemContent description="描述">标题</ItemContent>)
    const desc = container.querySelector('[data-item-content-description]')
    expect(desc).not.toBeNull()
    expect(desc?.textContent).toBe('描述')
    expect(container.querySelector('[data-item-content-title]')?.textContent).toBe('标题')
  })

  it('无 children 时 Title 槽仍渲染（空标题，DOM 结构稳定无分支）', () => {
    const { container } = render(<ItemContent leading={<i data-testid="lead" />} />)
    expect(container.querySelector('[data-item-content-title]')).not.toBeNull()
    expect(container.querySelector('[data-testid="lead"]')).not.toBeNull()
  })

  it('自拼装走命名空间 Root/Content/Title', () => {
    const { container } = render(
      <ItemContent.Root>
        <ItemContent.Content>
          <ItemContent.Title>自拼装</ItemContent.Title>
        </ItemContent.Content>
      </ItemContent.Root>,
    )
    expect(container.querySelector('[data-item-content-title]')?.textContent).toBe('自拼装')
  })
})
