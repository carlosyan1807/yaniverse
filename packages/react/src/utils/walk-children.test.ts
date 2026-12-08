import { createElement, Fragment } from 'react'
import { describe, expect, it } from 'vitest'

import { walkChildren } from './walk-children.ts'

const Tag = 'div'

function collect(children: Parameters<typeof walkChildren>[0]) {
  const seen: Array<{ depth: number; tag: string }> = []
  walkChildren(children, {
    visit: (child, depth) => {
      seen.push({ depth, tag: String(child.type) })
    },
  })
  return seen
}

describe('walkChildren', () => {
  it('前序遍历元素，depth 从 0 起逐层递增', () => {
    const tree = createElement(
      'section',
      null,
      createElement('div', null, createElement('span', null)),
      createElement('p', null),
    )

    expect(collect(tree)).toStrictEqual([
      { depth: 0, tag: 'section' },
      { depth: 1, tag: 'div' },
      { depth: 2, tag: 'span' },
      { depth: 1, tag: 'p' },
    ])
  })

  it('非元素子节点不触发 visit（字符串、数字、null、boolean）', () => {
    const tree = createElement('div', null, '文本', 42, null, false, createElement('span', null))

    expect(collect(tree)).toStrictEqual([
      { depth: 0, tag: 'div' },
      { depth: 1, tag: 'span' },
    ])
  })

  it('Fragment 结构透明：子节点继承同一 depth', () => {
    const tree = createElement(
      'div',
      null,
      createElement(Fragment, null, createElement('span', null)),
      createElement('p', null),
    )
    const seen: Array<{ depth: number; type: unknown }> = []

    walkChildren(tree, {
      visit: (child, depth) => {
        seen.push({ depth, type: child.type })
      },
    })

    expect(seen).toStrictEqual([
      { depth: 0, type: 'div' },
      { depth: 1, type: Fragment },
      { depth: 1, type: 'span' },
      { depth: 1, type: 'p' },
    ])
  })

  it('transparent 可换判据：自定义包装件不压层级', () => {
    const Wrapper = 'article'
    const tree = createElement('div', null, createElement(Wrapper, null, createElement('span', null)))
    const seen: number[] = []

    walkChildren(tree, {
      transparent: (child) => child.type === Wrapper,
      visit: (child, depth) => {
        if (child.type === 'span') seen.push(depth)
      },
    })

    expect(seen).toStrictEqual([1])
  })

  it("'skip' 不下钻该子树，但继续遍历兄弟", () => {
    const tree = createElement(
      'div',
      null,
      createElement('ul', null, createElement('li', null, createElement(Tag, null))),
      createElement('p', null),
    )
    const seen: string[] = []

    walkChildren(tree, {
      visit: (child) => {
        seen.push(String(child.type))
        return child.type === 'ul' ? 'skip' : 'descend'
      },
    })

    expect(seen).toStrictEqual(['div', 'ul', 'p'])
  })

  it("'stop' 立即终止整趟遍历", () => {
    const tree = createElement('div', null, createElement('span', null), createElement('p', null))
    const seen: string[] = []

    walkChildren(tree, {
      visit: (child) => {
        seen.push(String(child.type))
        return child.type === 'span' ? 'stop' : 'descend'
      },
    })

    expect(seen).toStrictEqual(['div', 'span'])
  })

  it('不返回指令等效 descend', () => {
    const tree = createElement('div', null, createElement('span', null))

    expect(collect(tree)).toStrictEqual([
      { depth: 0, tag: 'div' },
      { depth: 1, tag: 'span' },
    ])
  })

  it('maxNodes 预算耗尽即静默终止', () => {
    const tree = createElement(
      'div',
      null,
      createElement('span', null),
      createElement('span', null),
      createElement('span', null),
    )
    const seen: string[] = []

    walkChildren(tree, {
      maxNodes: 2,
      visit: (child) => {
        seen.push(String(child.type))
      },
    })

    expect(seen).toStrictEqual(['div', 'span'])
  })

  it('maxDepth 之内不下钻', () => {
    const tree = createElement('div', null, createElement('section', null, createElement('span', null)))
    const seen: string[] = []

    walkChildren(tree, {
      maxDepth: 0,
      visit: (child) => {
        seen.push(String(child.type))
      },
    })

    expect(seen).toStrictEqual(['div'])
  })
})
