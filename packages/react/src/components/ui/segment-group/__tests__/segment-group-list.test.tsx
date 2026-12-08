// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { SegmentGroup } from '../index.ts'

const items = ['日', '周'] as const

const renderGroup = (props: Partial<Parameters<typeof SegmentGroup>[0]> = {}) =>
  render(
    <SegmentGroup defaultValue="日" {...props}>
      <SegmentGroup.Label>周期</SegmentGroup.Label>
      <SegmentGroup.List>
        {items.map((item) => (
          <SegmentGroup.Item key={item} value={item}>
            <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
          </SegmentGroup.Item>
        ))}
      </SegmentGroup.List>
    </SegmentGroup>,
  )

const q = (container: HTMLElement, selector: string) => container.querySelector(selector) as HTMLElement | null

describe('segment-group List（自创凹槽层）', () => {
  it('凹槽与底色归 List，Label 是它的兄弟、不被裹进凹槽', () => {
    const { container } = renderGroup()
    const list = q(container, '[data-segment-group-list]')

    expect(list).not.toBeNull()
    expect(list?.className).toContain('bg-ui')
    expect(list?.className).toContain('p-1')
    // offsetParent 锚点：zag 的 offset* 相对它测量
    expect(list?.className).toContain('relative')
    // Label 不在 List 内
    expect(list?.querySelector('[data-segment-group-label]')).toBeNull()
  })

  it('List 自读 machine context 盖 data-orientation（recipe 吃 data-[orientation=…] 变体）', () => {
    const { container, rerender } = renderGroup()
    expect(q(container, '[data-segment-group-list]')?.getAttribute('data-orientation')).toBe('horizontal')

    rerender(
      <SegmentGroup defaultValue="日" orientation="vertical">
        <SegmentGroup.List>
          {items.map((item) => (
            <SegmentGroup.Item key={item} value={item}>
              <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
            </SegmentGroup.Item>
          ))}
        </SegmentGroup.List>
      </SegmentGroup>,
    )
    expect(q(container, '[data-segment-group-list]')?.getAttribute('data-orientation')).toBe('vertical')
  })

  it('indicator 由 List 内置输出（zag 注入 rect 变量），可关；indicatorFit 改凹槽 gutter', () => {
    const { container } = renderGroup()
    const list = q(container, '[data-segment-group-list]')
    // indicator 是 ark part（不只自创件有 data-scope/data-part），这里按 part 属性取
    const indicator = list?.querySelector('[data-scope="segment-group"][data-part="indicator"]')

    expect(indicator).not.toBeNull()
    // 尺寸只来自 recipe（zag 只写 custom property，不写 width/height）
    expect(indicator?.className).toContain('w-(--width)')

    // flush = 凹槽去掉 p-1：滑块与 item rect 重合，不做尺寸 calc
    const { container: flush } = renderGroup({ indicatorFit: 'flush' })
    const flushList = q(flush, '[data-segment-group-list]')
    expect(flushList?.className).toContain('p-0')
    expect(flushList?.className).not.toContain('p-1')
    expect(q(flush, '[data-scope="segment-group"][data-part="indicator"]')?.className).not.toContain('calc(')
  })

  it('indicator={false} 关闭内置指示器（自绘场景）', () => {
    const { container } = render(
      <SegmentGroup defaultValue="日">
        <SegmentGroup.List indicator={false}>
          <SegmentGroup.Item value="日">
            <SegmentGroup.ItemText>日</SegmentGroup.ItemText>
          </SegmentGroup.Item>
        </SegmentGroup.List>
      </SegmentGroup>,
    )

    expect(q(container, '[data-scope="segment-group"][data-part="indicator"]')).toBeNull()
  })

  it('内置 indicator + 自传 Indicator：dev 提示双滑块，不静默叠加', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(
      <SegmentGroup defaultValue="日">
        <SegmentGroup.List>
          <SegmentGroup.Indicator />
          <SegmentGroup.Item value="日">
            <SegmentGroup.ItemText>日</SegmentGroup.ItemText>
          </SegmentGroup.Item>
        </SegmentGroup.List>
      </SegmentGroup>,
    )

    const warnings = warn.mock.calls.map((args) => String(args[0]))
    expect(warnings.some((message) => message.includes('叠加两个滑块'))).toBe(true)
    warn.mockRestore()
  })

  it('asChild 时不内置 indicator：宿主即凹槽（滑块需 indicator={false} 自拼）', () => {
    const { container } = render(
      <SegmentGroup defaultValue="日">
        <SegmentGroup.List asChild>
          <div data-testid="host">
            <SegmentGroup.Item value="日">
              <SegmentGroup.ItemText>日</SegmentGroup.ItemText>
            </SegmentGroup.Item>
          </div>
        </SegmentGroup.List>
      </SegmentGroup>,
    )

    const host = container.querySelector('[data-testid="host"]') as HTMLElement
    // 宿主接管凹槽（拿到 List 的样式与 part 属性），item 仍在宿主内
    expect(host.getAttribute('data-segment-group-list')).not.toBeNull()
    expect(host.className).toContain('bg-ui')
    expect(container.querySelectorAll('[data-scope="segment-group"][data-part="item"]').length).toBe(1)
    expect(container.querySelector('[data-scope="segment-group"][data-part="indicator"]')).toBeNull()
  })

  it('内置件排在 children 之后：应用层的 first: 落在自己写的第一个节点上', () => {
    const { container } = renderGroup()
    const list = q(container, '[data-segment-group-list]')
    const nodes = Array.from(list?.children ?? []) as HTMLElement[]

    expect(nodes[0]?.getAttribute('data-part')).toBe('item')
    expect(nodes.at(-1)?.getAttribute('data-part')).toBe('indicator')
  })

  it('asChild 时宿主的 className 与凹槽类经由 twMerge 合并（数组不丢类）', () => {
    const { container } = render(
      <SegmentGroup defaultValue="日">
        <SegmentGroup.List asChild indicator={false}>
          <div data-testid="host" className={['p-4', 'host-x'] as unknown as string}>
            <SegmentGroup.Item value="日">
              <SegmentGroup.ItemText>日</SegmentGroup.ItemText>
            </SegmentGroup.Item>
          </div>
        </SegmentGroup.List>
      </SegmentGroup>,
    )

    const host = container.querySelector('[data-testid="host"]') as HTMLElement
    expect(host.className).toContain('host-x')
    expect(host.className).toContain('bg-ui')
    // twMerge：宿主的 p-4 覆盖凹槽默认 p-1
    expect(host.className).toContain('p-4')
    expect(host.className).not.toContain('p-1')
  })

  it('indicator={false} 时 asChild 交由 ark 接管（宿主即凹槽）', () => {
    const { container } = render(
      <SegmentGroup defaultValue="日">
        <SegmentGroup.List asChild indicator={false}>
          <div data-testid="host">
            <SegmentGroup.Item value="日">
              <SegmentGroup.ItemText>日</SegmentGroup.ItemText>
            </SegmentGroup.Item>
          </div>
        </SegmentGroup.List>
      </SegmentGroup>,
    )

    const host = container.querySelector('[data-testid="host"]') as HTMLElement
    // 宿主成为凹槽本身（拿到 List 的样式与 part 属性），而非被包一层
    expect(host.getAttribute('data-segment-group-list')).not.toBeNull()
    expect(host.className).toContain('bg-ui')
    expect(container.querySelector('[data-scope="segment-group"][data-part="indicator"]')).toBeNull()
  })
})
