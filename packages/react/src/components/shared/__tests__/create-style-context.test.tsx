// @vitest-environment jsdom

import { render, screen } from '@testing-library/react'
import type { CSSProperties } from 'react'
import { describe, expect, it } from 'vitest'

import { tv } from '@yaniverse/design/styling'

import { createStyleContext } from '../create-style-context.ts'

const probeRecipe = tv({
  slots: {
    root: 'root-base p-2',
    part: 'part-base p-2',
  },
  variants: {
    tone: {
      hot: { part: 'text-hot' },
      cold: { part: 'text-cold' },
    },
  },
  defaultVariants: { tone: 'cold' },
})

const { withProvider, usePartProps } = createStyleContext(probeRecipe, { name: 'Probe', strict: false })
const ProbeRoot = withProvider('div', 'root')

interface ProbePartProps {
  tone?: 'hot' | 'cold'
  className?: string
  style?: CSSProperties
  id?: string
}

function ProbePart(props: ProbePartProps) {
  const { partClassName, partStyle, ...rest } = usePartProps('part', props)
  return <span data-testid="part" {...rest} className={partClassName} style={partStyle} />
}

describe('createStyleContext · usePartProps', () => {
  it('合并 Root 变体 / classNames / styles 与局部覆盖（twMerge 后者胜）', () => {
    render(
      <ProbeRoot tone="hot" classNames={{ part: 'p-4 root-channel' }} styles={{ part: { color: 'red' } }}>
        <ProbePart className="local p-6" style={{ fontSize: 12 }} id="probe" />
      </ProbeRoot>,
    )
    const el = screen.getByTestId('part')
    expect(el.className).toContain('text-hot') // Root 变体
    expect(el.className).toContain('root-channel') // classNames 通道
    expect(el.className).toContain('local') // 局部 class
    expect(el.className).toContain('p-6') // twMerge：局部覆盖 Root
    expect(el.className).not.toContain('p-2')
    expect(el.style.color).toBe('red') // styles 通道
    expect(el.style.fontSize).toBe('12px') // 局部 style
    expect(el.id).toBe('probe') // rest 保留
    expect(el.hasAttribute('tone')).toBe(false) // variant 键不进 DOM
  })

  it('局部 variant 覆盖 Root 变体', () => {
    render(
      <ProbeRoot tone="hot">
        <ProbePart tone="cold" />
      </ProbeRoot>,
    )
    expect(screen.getByTestId('part').className).toContain('text-cold')
    expect(screen.getByTestId('part').className).not.toContain('text-hot')
  })

  it('无 Provider（strict: false）时回落 recipe 默认值', () => {
    render(<ProbePart />)
    const el = screen.getByTestId('part')
    expect(el.className).toContain('part-base')
    expect(el.className).toContain('text-cold') // defaultVariants
  })
})
