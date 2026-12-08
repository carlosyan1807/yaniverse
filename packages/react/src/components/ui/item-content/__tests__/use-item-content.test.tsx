// @vitest-environment jsdom
import { render } from '@testing-library/react'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { ItemContent } from '../index.ts'
import type { ItemContentStyleProps } from '../use-item-content.ts'
import { resolveItemContentLayout, useItemContent } from '../use-item-content.ts'

/**
 * 最小单元素宿主：用钩子铺段，根由宿主自己决定（这里用 div 代替 `<a>`）。
 *
 * 钩子是**创建者**，不读 ctx，所以裸用合法——只有渲染 `ItemContent.Title` 这类
 * part 组件时才需要外面有 Provider（见最后一组用例）。
 */
function ProbeHost(
  props: { description?: ReactNode; leading?: ReactNode; children?: ReactNode } & ItemContentStyleProps,
) {
  const { parts, has, partProps } = useItemContent(props)
  return (
    <div data-probe {...partProps.root}>
      {has.leading && <div {...partProps.leading}>{parts.leading}</div>}
      <div {...partProps.content}>
        <div {...partProps.title}>{parts.title}</div>
        {has.description && <p {...partProps.description}>{parts.description}</p>}
      </div>
    </div>
  )
}

/** 一次创建、一处下发：钩子的 `providerProps` 交给 Provider，本件的 part 组件吃到同一套账 */
function ProviderHost(props: { classNames?: { title?: string } }) {
  const ic = useItemContent({ children: '钩子标题', size: 'sm', classNames: props.classNames })
  return (
    <ItemContent.Provider {...ic.providerProps}>
      <div data-hook-title {...ic.partProps.title}>
        {ic.parts.title}
      </div>
      <ItemContent.Title>组件标题</ItemContent.Title>
    </ItemContent.Provider>
  )
}

describe('resolveItemContentLayout', () => {
  it('children 归到 title，其余原样按 part 分发', () => {
    const { parts } = resolveItemContentLayout({ children: '标题', description: '描述', leading: 'L' })
    expect(parts.title).toBe('标题')
    expect(parts.description).toBe('描述')
    expect(parts.leading).toBe('L')
  })

  it('存在性判据用 `!= null`：undefined/null 不算，空串与 0 算', () => {
    const absent = resolveItemContentLayout({})
    expect(absent.has).toEqual({
      before: false,
      leading: false,
      description: false,
      trailing: false,
      after: false,
    })

    const present = resolveItemContentLayout({ before: null, leading: '', description: 0, trailing: false })
    expect(present.has.leading).toBe(true)
    expect(present.has.description).toBe(true)
    // `false` 是合法节点（React 渲染为空），不同于 null——但二态槽约定下仍视为「给了」
    expect(present.has.trailing).toBe(true)
    expect(present.has.before).toBe(false)
  })
})

describe('useItemContent（创建者）', () => {
  it('各 part 的类名与组件形态逐字一致（同一份 recipe）', () => {
    const props = { children: '标题', description: '描述', leading: <i data-icon /> }
    const view = render(<ItemContent {...props} />)
    const componentTitle = view.container.querySelector('[data-item-content-title]')
    const componentContent = view.container.querySelector('[data-item-content-content]')
    view.unmount()

    const probe = render(<ProbeHost {...props} />)
    const probeTitle = probe.container.querySelector('[data-item-content-title]')
    const probeContent = probe.container.querySelector('[data-item-content-content]')

    expect(probeTitle?.className).toBe(componentTitle?.className)
    expect(probeContent?.className).toBe(componentContent?.className)
  })

  it('钩子形态产出与组件形态相同的 part 结构与 data 属性', () => {
    const props = { children: '标题', description: '描述' }
    const view = render(<ItemContent {...props} />)
    const componentRoot = view.container.querySelector('[data-item-content-root]')
    const componentClassName = componentRoot?.className
    const componentInner = componentRoot?.innerHTML
    view.unmount()

    const probe = render(<ProbeHost {...props} />)
    const probeRoot = probe.container.querySelector('[data-probe]')
    // 宿主元素本身就是 root：类名（含边道补偿与 gap）必须与组件形态逐字一致
    expect(probeRoot?.className).toBe(componentClassName)
    // 组件的根即 ItemContentRoot，其 innerHTML 就是「content + title/description」这一段
    expect(probeRoot?.innerHTML).toBe(componentInner)
  })

  it('轴从入参进：size 与组件形态的同一轴逐字一致', () => {
    const view = render(<ItemContent size="sm">标题</ItemContent>)
    const componentTitle = view.container.querySelector('[data-item-content-title]')
    view.unmount()

    const probe = render(<ProbeHost size="sm">标题</ProbeHost>)
    expect(probe.container.querySelector('[data-item-content-title]')?.className).toBe(componentTitle?.className)
  })

  it('classNames/styles 通道从入参进（不走 ctx）', () => {
    const { container } = render(
      <ProbeHost classNames={{ title: 'text-danger' }} styles={{ title: { letterSpacing: '1px' } }}>
        标题
      </ProbeHost>,
    )
    const title = container.querySelector('[data-item-content-title]')
    expect(title?.className).toContain('text-danger')
    expect(title?.getAttribute('style')).toContain('letter-spacing')
  })
})

describe('ItemContent.Provider（下发者）', () => {
  it('providerProps 与 partProps 是同一份账：钩子铺的节点与 part 组件类名逐字相等', () => {
    const { container } = render(<ProviderHost classNames={{ title: 'text-danger' }} />)
    const hookTitle = container.querySelector('[data-hook-title]')
    const partTitle = container.querySelectorAll('[data-item-content-title]')[0]

    expect(hookTitle?.className).toContain('text-danger')
    expect(partTitle?.className).toBe(hookTitle?.className)
  })

  it('part 组件没有 Provider 时抛错（strict 未放开）', () => {
    // React 会把 render 期的 throw 冒泡到 console.error，这里静音以保持输出干净
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<ItemContent.Title>标题</ItemContent.Title>)).toThrow(
      'Context ItemContent 必须在 ItemContentProvider 内使用',
    )
    spy.mockRestore()
  })
})
