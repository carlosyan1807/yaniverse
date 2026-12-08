// @vitest-environment jsdom

import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { ScrollAreaProps } from '../index.ts'
import { ScrollArea } from '../index.ts'

const CORNER = '[data-part="corner"]'

function renderScrollArea(orientations?: ScrollAreaProps['orientations']) {
  return render(
    <ScrollArea {...(orientations === undefined ? {} : { orientations })} className="h-20 w-20">
      <div className="h-40 w-40">内容</div>
    </ScrollArea>,
  )
}

/**
 * Corner 装配契约（zag `scroll-area.machine.mjs` / `scroll-area.connect.mjs`）：
 * - 机器只在 `dom.getCornerEl` 命中时才量测 `cornerSize`，量的是两条轨道的交叉轴
 *   尺寸，写到 root 的 `--corner-*`；轨道 inline style 用它内缩让开交叉口。
 * - 单轴时 `cornerHidden = scrollbarXHidden || scrollbarYHidden` 恒真（hidden 只看
 *   溢出，不看有没有渲染该条），corner 是死节点——故复合件只双轴输出。
 */
describe('ScrollArea Corner 装配', () => {
  it('缺省单竖条不输出 Corner（单轴 machine 恒 hidden 的死节点）', () => {
    const { container } = renderScrollArea()
    expect(container.querySelector(CORNER)).toBeNull()
  })

  it('单横条不输出 Corner', () => {
    const { container } = renderScrollArea('horizontal')
    expect(container.querySelector(CORNER)).toBeNull()
  })

  it('双轴输出唯一 Corner（cornerSize 量测锚点，缺它轨道交叉口重叠）', () => {
    const { container } = renderScrollArea('both')
    expect(container.querySelectorAll(CORNER)).toHaveLength(1)
  })
})
