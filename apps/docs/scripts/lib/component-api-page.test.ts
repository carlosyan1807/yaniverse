import assert from 'node:assert/strict'
import test from 'node:test'

import {
  dataAttrDescriptionKey,
  partDescriptionKey,
  propDescriptionKey,
  variantDescriptionKey,
} from '#/lib/collections/markdown/component-keys.ts'
import { buildComponentApiPage, componentApiPageOf } from '#/lib/component-api-page.ts'
import type { ComponentDoc, ComponentProp } from '#/lib/loaders/components/types.ts'

function prop(name: string, overrides: Partial<ComponentProp> = {}): ComponentProp {
  return {
    name,
    origin: 'own',
    type: 'string',
    optional: true,
    description: '',
    ...overrides,
  }
}

function doc(): ComponentDoc {
  return {
    component: 'demo',
    examples: {},
    variants: [
      {
        axis: 'size',
        type: "'sm' | 'md'",
        values: ['sm', 'md'],
        defaultValue: 'md',
        description: '',
      },
    ],
    parts: [
      {
        name: 'Root',
        element: 'div',
        description: '',
        props: [
          prop('disabled', { type: 'boolean', optional: false, defaultValue: 'false' }),
          prop('alpha', { type: 'string' }),
          prop('asChild', { type: 'boolean' }),
        ],
        dataAttrs: [{ attr: 'data-state', description: '' }],
      },
      {
        name: 'Child',
        description: '',
        props: [prop('z', { optional: false }), prop('b', { type: 'number' })],
        dataAttrs: [],
      },
    ],
  }
}

test('buildComponentApiPage assembles sections, sorted rows, axis rows and descriptions', () => {
  const html = {
    [partDescriptionKey('Root')]: '<p>根节点</p>',
    [propDescriptionKey('Root', 'disabled')]: '<p>禁用</p>',
    [variantDescriptionKey('size')]: '<p>尺寸</p>',
    [dataAttrDescriptionKey('Root', 0)]: '<p>状态</p>',
    [propDescriptionKey('Root', 'alpha')]: '<p>alpha 描述</p>',
    [propDescriptionKey('Root', 'asChild')]: '<p>通用</p>',
  }

  const page = buildComponentApiPage(doc(), html)
  const [root, child] = page.sections
  assert.ok(root)
  assert.ok(child)

  assert.equal(page.component, 'demo')
  assert.equal(root.title, 'Demo.Root')
  assert.equal(root.slug, 'demo-root')
  assert.equal(root.element, 'div')
  assert.equal(root.description, '<p>根节点</p>')
  assert.deepEqual(
    root.primaryRows.map((row) => row.name),
    ['disabled', 'alpha', 'size'],
  )
  assert.equal(root.primaryRows[0]?.optional, false)
  assert.equal(root.primaryRows[0]?.description, '<p>禁用</p>')
  assert.equal(root.primaryRows[2]?.isRecipeAxis, true)
  assert.equal(root.primaryRows[2]?.type, "'sm' | 'md'")
  assert.equal(root.primaryRows[2]?.defaultValue, 'md')
  assert.equal(root.primaryRows[2]?.description, '<p>尺寸</p>')
  assert.deepEqual(
    root.utilityRows.map((row) => row.name),
    ['asChild'],
  )
  assert.equal(root.utilityRows[0]?.description, '<p>通用</p>')
  assert.deepEqual(root.dataAttrs, [{ displayName: '[data-state]', description: '<p>状态</p>' }])

  // 变体轴只挂在 axisHost（这里是真正独立的 Root）上；必填项置顶后其余按名排序。
  assert.deepEqual(
    child.primaryRows.map((row) => row.name),
    ['z', 'b'],
  )
  assert.equal(child.primaryRows[0]?.optional, false)
  assert.equal(child.primaryRows[1]?.description, '')
  assert.equal(
    child.primaryRows.some((row) => row.isRecipeAxis),
    false,
  )
})

test('buildComponentApiPage rejects a doc without parts', () => {
  const empty = doc()
  empty.parts = []
  assert.throws(() => buildComponentApiPage(empty, {}), /没有「demo」的 parts/)
})

test('componentApiPageOf returns locals model and fails loudly when missing', () => {
  const page = buildComponentApiPage(doc(), {})
  assert.equal(componentApiPageOf({ componentApiPage: page }), page)
  assert.throws(() => componentApiPageOf({}), /Astro\.locals\.componentApiPage/)
})
