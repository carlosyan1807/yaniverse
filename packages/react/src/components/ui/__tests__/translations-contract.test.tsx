// @vitest-environment jsdom
// 23 组件文案契约：缺省表字段无 undefined + 三条代表通道（缺省中文 / provider / 显式 prop）
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ConfigProvider } from '#/providers/config/index.ts'

import { FloatingPanel } from '../floating-panel/index.ts'
import { Pagination } from '../pagination/index.ts'
import { Popover } from '../popover/index.ts'

/**
 * 缺省表自动枚举（`ui/<comp>/translations.ts` 为约定路径）：新增组件建表即纳入契约，
 * 无需手工维护清单。表数量下限防 glob 断链导致的静默空跑。
 */
const TABLE_MODULES = import.meta.glob<Record<string, unknown>>('../*/translations.ts', { eager: true })

const TABLES = Object.fromEntries(
  Object.entries(TABLE_MODULES)
    .map(([path, module]) => [
      path.split('/')[1] ?? path,
      Object.entries(module).find(([name, value]) => name.endsWith('Translations') && typeof value === 'object')?.[1],
    ])
    .filter((entry): entry is [string, Record<string, unknown>] => typeof entry[1] === 'object' && entry[1] !== null),
)

/** 任意值兜底：回调内属性访问/字符串插值/算术都不抛（只为验证「可调用不炸」，不校验措辞） */
const ANY_VALUE: unknown = new Proxy(function stub() {}, {
  get: (_target, key) => (key === Symbol.toPrimitive ? () => 'stub' : ANY_VALUE),
  apply: () => 'stub',
})

describe('ark 组件文案缺省表', () => {
  it('全部表逐字段有值（无 undefined 空洞）', () => {
    expect(Object.keys(TABLES).length).toBeGreaterThanOrEqual(29)
    for (const [name, table] of Object.entries(TABLES)) {
      for (const [field, value] of Object.entries(table)) {
        expect(value, `${name}.${field}`).not.toBeUndefined()
      }
    }
  })

  it('函数型文案可被调用且不抛（zag 会以真实 details 调用）', () => {
    for (const [name, table] of Object.entries(TABLES)) {
      for (const [field, value] of Object.entries(table)) {
        if (typeof value !== 'function') continue
        expect(
          () => (value as (...args: unknown[]) => string)(ANY_VALUE, ANY_VALUE, ANY_VALUE),
          `${name}.${field}`,
        ).not.toThrow()
      }
    }
  })
})

describe('Root 注入通道（缺省 / provider / 显式 prop）', () => {
  it('popover：直通型 Root 的缺省中文文案直达 zag close trigger', () => {
    render(
      <Popover.Root defaultOpen>
        <Popover.Trigger>打开</Popover.Trigger>
        <Popover.Content>
          <Popover.CloseTrigger>×</Popover.CloseTrigger>
        </Popover.Content>
      </Popover.Root>,
    )

    // 直通型 Root（props 全量进 useXxx，无 splitProps 白名单）同样吃 HOC 注入
    expect(screen.getByRole('button', { name: '关闭' })).toBeDefined()
  })

  it('pagination：缺省中文文案直达 zag part', () => {
    render(
      <Pagination count={5} pageSize={1}>
        <Pagination.PrevTrigger />
        <Pagination.NextTrigger />
      </Pagination>,
    )

    expect(screen.getByRole('button', { name: '上一页' })).toBeDefined()
    expect(screen.getByRole('button', { name: '下一页' })).toBeDefined()
  })

  it('pagination：provider 分节覆盖缺省', () => {
    render(
      <ConfigProvider value={{ pagination: { translations: { prevTriggerLabel: 'Previous' } } }}>
        <Pagination count={5} pageSize={1}>
          <Pagination.PrevTrigger />
        </Pagination>
      </ConfigProvider>,
    )

    expect(screen.getByRole('button', { name: 'Previous' })).toBeDefined()
  })

  it('pagination：显式 prop 覆盖 provider', () => {
    render(
      <ConfigProvider value={{ pagination: { translations: { prevTriggerLabel: 'Previous' } } }}>
        <Pagination count={5} pageSize={1} translations={{ prevTriggerLabel: '上一页（显式）' }}>
          <Pagination.PrevTrigger />
        </Pagination>
      </ConfigProvider>,
    )

    expect(screen.getByRole('button', { name: '上一页（显式）' })).toBeDefined()
  })

  it('floating-panel：zag 硬编码的 "Close Window" 被封装层扩展字段替换', () => {
    render(
      <FloatingPanel open>
        <FloatingPanel.Content>
          <FloatingPanel.CloseTrigger />
        </FloatingPanel.Content>
      </FloatingPanel>,
    )

    expect(screen.getByRole('button', { name: '关闭窗口' })).toBeDefined()
  })

  it('floating-panel：Root 显式 prop 覆盖封装层扩展字段', () => {
    render(
      <FloatingPanel open translations={{ closeTriggerLabel: '收起面板' }}>
        <FloatingPanel.Content>
          <FloatingPanel.CloseTrigger />
        </FloatingPanel.Content>
      </FloatingPanel>,
    )

    expect(screen.getByRole('button', { name: '收起面板' })).toBeDefined()
  })

  it('嵌套同组件：内层 Root 不继承外层文案', () => {
    render(
      <FloatingPanel open translations={{ closeTriggerLabel: '外层关闭' }}>
        <FloatingPanel.Content>
          <FloatingPanel.CloseTrigger />
        </FloatingPanel.Content>
        <FloatingPanel open>
          <FloatingPanel.Content>
            <FloatingPanel.CloseTrigger />
          </FloatingPanel.Content>
        </FloatingPanel>
      </FloatingPanel>,
    )

    // 外层按钮取显式 prop，内层按钮回退缺省表（HOC 只用本地合并，不读祖先注入）
    expect(screen.getByRole('button', { name: '外层关闭' })).toBeDefined()
    expect(screen.getByRole('button', { name: '关闭窗口' })).toBeDefined()
  })
})
