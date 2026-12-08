// @vitest-environment jsdom
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react'
import { Fragment } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Table } from './index.ts'

afterEach(cleanup)

const ROWS = ['张三', '李四']

function StaticTable({
  contentProps,
  triggerProps,
}: {
  contentProps?: React.ComponentProps<typeof Table.Content>
  triggerProps?: React.ComponentProps<typeof Table.ExpandTrigger>
} = {}) {
  return (
    <Table.Root>
      <Table.Content {...contentProps}>
        <Table.Body>
          {ROWS.map((name) => (
            <Fragment key={name}>
              <Table.Row rowId={name}>
                <Table.Cell>
                  <Table.ExpandTrigger rowId={name} {...triggerProps} />
                  {name}
                </Table.Cell>
              </Table.Row>
              <Table.ExpandableContent rowId={name} colSpan={1}>
                <span data-testid={`detail-${name}`}>详情：{name}</span>
              </Table.ExpandableContent>
            </Fragment>
          ))}
        </Table.Body>
      </Table.Content>
    </Table.Root>
  )
}

describe('Table expansion', () => {
  it('非受控：点击自闭环（钮态 + 行钩子 + 详情显隐 + lazyMount）', async () => {
    const { container } = render(<StaticTable contentProps={{ defaultExpandedValue: [] }} />)

    // 收起态：详情行常驻骨架但 hidden，内容 lazyMount 未挂载
    expect(container.querySelectorAll('[data-detail]')).toHaveLength(2)
    expect(container.querySelector('[data-detail]:not([hidden])')).toBeNull()
    expect(container.querySelector('[data-testid="detail-张三"]')).toBeNull()
    expect(container.querySelector('tr[data-row-expanded]')).toBeNull()

    fireEvent.click(container.querySelector('[aria-label="展开"]')!)

    // 展开后：钮 label 双态 + 主行 data-row-expanded + 详情显 + 内容挂载
    // （machine 更新异步拍；钮 label 与 collapsible.visible 不同拍——presence
    // 进入另有一拍，高负载下会落在下一次提交——故整体等齐备再断言）
    await waitFor(() => {
      const trigger = container.querySelector('[aria-label="收起"]')
      expect(trigger?.getAttribute('data-row-expanded')).toBe('')
      expect(container.querySelector('[data-detail]:not([hidden])')?.textContent).toContain('详情：张三')
      expect(container.querySelector('tr[data-row-expanded] td')?.textContent).toContain('张三')
    })

    fireEvent.click(container.querySelector('[aria-label="收起"]')!)
    await waitFor(() => expect(container.querySelector('[data-detail]:not([hidden])')).toBeNull())
    expect(container.querySelector('[aria-label="展开"]')).not.toBeNull()
  })

  it('受控：expandedValue 驱动 + onExpandedChange 回写', async () => {
    const handleChange = vi.fn()
    const { container, rerender } = render(
      <StaticTable contentProps={{ expandedValue: ['张三'], onExpandedChange: handleChange }} />,
    )
    await waitFor(() =>
      expect(container.querySelector('[data-detail]:not([hidden])')?.textContent).toContain('详情：张三'),
    )

    // 受控下点击 → 回写回调（态由父组件收，machine 不自改）
    fireEvent.click(container.querySelector('[aria-label="收起"]')!)
    await waitFor(() => expect(handleChange).toHaveBeenCalledWith([]))

    // 父组件收态 → 详情藏
    rerender(<StaticTable contentProps={{ expandedValue: [], onExpandedChange: handleChange }} />)
    await waitFor(() => expect(container.querySelector('[data-detail]:not([hidden])')).toBeNull())
  })

  it('三 props 全缺席 = 普通表（无 Provider 痕迹）', () => {
    const { container } = render(
      <Table.Root>
        <Table.Content>
          <Table.Body>
            <Table.Row>
              <Table.Cell>张三</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Content>
      </Table.Root>,
    )
    expect(container.querySelector('tr[data-row-expanded]')).toBeNull()
    expect(container.querySelector('[data-detail]')).toBeNull()
  })

  it('无 Provider 的普通表 + 受控 expanded：可从空到按钮而不触发 hooks 顺序错误', () => {
    const renderTrigger = (expanded?: boolean) => (
      <Table.Root>
        <Table.Content>
          <Table.Body>
            <Table.Row>
              <Table.Cell>
                <Table.ExpandTrigger rowId="张三" {...(expanded === undefined ? {} : { expanded })} />
                张三
              </Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Content>
      </Table.Root>
    )

    const { container, rerender } = render(renderTrigger())
    expect(container.querySelector('button')).toBeNull()

    // 同一组件从 null 分支切到按钮分支；hooks 必须始终同序。
    rerender(renderTrigger(false))
    expect(container.querySelector('button')).not.toBeNull()
  })

  it('rowId 缺席 = 普通行（Content 启用展开也不消费）', () => {
    const { container } = render(
      <Table.Root>
        <Table.Content defaultExpandedValue={['张三']}>
          <Table.Body>
            <Table.Row>
              <Table.Cell>张三</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Content>
      </Table.Root>,
    )
    expect(container.querySelector('tr[data-row-expanded]')).toBeNull()
  })

  it('content props 拆包：tr 无 accordion 体系键，有 id/data-state', async () => {
    const { container } = render(<StaticTable contentProps={{ defaultExpandedValue: ['张三'] }} />)
    await waitFor(() => expect(container.querySelector('[data-detail]:not([hidden])')).not.toBeNull())
    const detail = container.querySelector('[data-detail]:not([hidden])')!
    expect(detail.getAttribute('role')).toBeNull()
    // table 自有体系键保留（partAttrs.row），accordion 的不串入
    expect(detail.hasAttribute('data-table-row')).toBe(true)
    expect(detail.getAttribute('data-disabled')).toBeNull()
    expect(detail.getAttribute('data-focus')).toBeNull()
    expect(detail.id).not.toBe('')
    expect(detail.getAttribute('data-state')).toBe('open')
  })

  it('trigger↔content aria 双向联动', async () => {
    const { container } = render(<StaticTable contentProps={{ defaultExpandedValue: [] }} />)
    const trigger = container.querySelector('[aria-label="展开"]')!
    const detail = container.querySelector('[data-detail]')!
    expect(trigger.getAttribute('aria-controls')).toBe(detail.id)
    expect(detail.getAttribute('aria-labelledby')).toBe(trigger.id)
    expect(trigger.getAttribute('aria-expanded')).toBe('false')
    // button 自有体系键保留，accordion 的不串入
    expect(trigger.hasAttribute('data-button-root')).toBe(true)

    fireEvent.click(trigger)
    await waitFor(() =>
      expect(container.querySelector('[aria-label="收起"]')!.getAttribute('aria-expanded')).toBe('true'),
    )
  })

  it('误用：普通表内 Trigger/Content 不渲染 + dev 警告', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    try {
      const { container } = render(
        <Table.Root>
          <Table.Content>
            <Table.Body>
              <Table.Row>
                <Table.Cell>
                  <Table.ExpandTrigger rowId="x" />
                </Table.Cell>
              </Table.Row>
              <Table.ExpandableContent rowId="x" colSpan={1}>
                详情
              </Table.ExpandableContent>
            </Table.Body>
          </Table.Content>
        </Table.Root>,
      )
      expect(container.querySelector('button')).toBeNull()
      expect(container.querySelector('[data-detail]')).toBeNull()
      expect(warn).toHaveBeenCalledTimes(2)
    } finally {
      warn.mockRestore()
    }
  })
})
