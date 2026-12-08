// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

// codegen 的输入源（design 提取库运行时提取）：parity 参照的唯一来源
import type { IconRecord } from '../../../../../design/scripts/extract-icons.ts'
import { extractIconRecords } from '../../../../../design/scripts/extract-icons.ts'
import { REACT_ICON_NAMES } from '../../../../scripts/generate-icons.ts'
import type { IconProps } from '../icon.tsx'
import * as icons from '../icon-set.gen.tsx'

type IconComponent = (props: IconProps) => React.ReactElement

/** 提取记录全集（= icon-set.gen.tsx 的生成全集） */
const records: IconRecord[] = await extractIconRecords(REACT_ICON_NAMES)

/** 组件导出映射（命名空间直取会触发 tree-shaking 告警，经 Record 间接访问） */
const componentMap = icons as unknown as Record<string, IconComponent>

/** 与 codegen 同名的组件名算法（全名 → 组件导出名） */
function toComponentName(fullName: string): string {
  const pascal = (fullName.split(':')[1] ?? '')
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
  return `Icon${pascal}`
}

describe('内置图标集（icons/icon-set.gen.tsx）', () => {
  it('生成全集与清单一致（无缺漏/无多余导出）', () => {
    expect(records.length).toBeGreaterThan(0)

    for (const record of records) {
      expect(icons, `清单图标 ${record.fullName} 未生成组件`).toHaveProperty(toComponentName(record.fullName))
    }

    const expected = new Set(records.map((record) => toComponentName(record.fullName)))
    for (const exportName of Object.keys(icons)) {
      expect(expected.has(exportName), `多余导出 ${exportName}`).toBe(true)
    }
  })

  it('全量图标：JSX 渲染 DOM 与 dangerouslySetInnerHTML 参照一致', () => {
    for (const record of records) {
      const Component = componentMap[toComponentName(record.fullName)]
      if (Component === undefined) throw new Error(`图标 ${record.fullName} 未生成组件`)
      const { container: jsxContainer } = render(<Component />)
      const jsxSvg = jsxContainer.querySelector('svg')
      if (jsxSvg === null) throw new Error(`图标 ${record.fullName} 未渲染出 <svg>`)

      const { container: refContainer } = render(<svg dangerouslySetInnerHTML={{ __html: record.body }} />)
      const refSvg = refContainer.querySelector('svg')
      if (refSvg === null) throw new Error(`参照实现未渲染出 <svg>：${record.fullName}`)

      expect(jsxSvg.innerHTML, `${record.fullName}: body 与参照不一致`).toBe(refSvg.innerHTML)
      expect(jsxSvg.getAttribute('viewBox'), `${record.fullName}: viewBox 不符`).toBe(`0 0 ${record.w} ${record.h}`)
    }
  })

  it('共享呈现层：缺省装饰性 ARIA 与 em 尺寸', () => {
    const { container } = render(<icons.IconCheck />)
    const svg = container.querySelector('svg')
    expect(svg).not.toBeNull()
    expect(svg?.getAttribute('aria-hidden')).toBe('true')
    expect(svg?.getAttribute('role')).toBe('presentation')
    expect(svg?.getAttribute('width')).toBe('1.25em')
    expect(svg?.getAttribute('height')).toBe('1.25em')
    expect(svg?.getAttribute('fill')).toBe('currentColor')
  })

  it('共享呈现层：有 aria-label 时转语义性图标并透传 props', () => {
    const { container } = render(<icons.IconCheck aria-label="已选" width={32} height={32} />)
    const svg = container.querySelector('svg')
    expect(svg?.getAttribute('role')).toBe('img')
    expect(svg?.getAttribute('width')).toBe('32')
    expect(svg?.getAttribute('height')).toBe('32')
  })

  it('className 合并保留内置 shrink-0', () => {
    const { container } = render(<icons.IconCheck className="size-4 text-primary" />)
    const svg = container.querySelector('svg')
    expect(svg?.getAttribute('class')).toContain('shrink-0')
    expect(svg?.getAttribute('class')).toContain('size-4')
    expect(svg?.getAttribute('class')).toContain('text-primary')
  })
})
