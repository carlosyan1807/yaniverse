import assert from 'node:assert/strict'
import test from 'node:test'

import { mergeComponentDoc } from '#/lib/loaders/components/merge.ts'
import type { ComponentApi, ComponentOverrides, FrameworkOverrides } from '#/lib/loaders/components/types.ts'

function api(): ComponentApi {
  return {
    component: 'demo',
    variants: [],
    parts: [
      {
        name: 'Demo',
        description: '',
        props: [
          {
            name: 'asChild',
            origin: 'own',
            type: 'boolean',
            optional: true,
            description: '源码描述',
          },
        ],
      },
    ],
    types: {},
  }
}

function framework(description: string): FrameworkOverrides {
  return { componentProps: { asChild: { description } } }
}

test('mergeComponentDoc applies framework shared prop descriptions', () => {
  const doc = mergeComponentDoc(api(), undefined, framework('共享描述'))
  assert.equal(doc.parts[0]?.props[0]?.description, '共享描述')
})

test('mergeComponentDoc prefers component overrides over framework shared descriptions', () => {
  const overrides: ComponentOverrides = {
    parts: {
      Demo: {
        props: {
          asChild: { description: '组件级描述' },
        },
      },
    },
  }
  const doc = mergeComponentDoc(api(), overrides, framework('共享描述'))
  assert.equal(doc.parts[0]?.props[0]?.description, '组件级描述')
})

test('mergeComponentDoc keeps extracted prop facts alongside shared descriptions', () => {
  const doc = mergeComponentDoc(api(), undefined, framework('共享描述'))
  const prop = doc.parts[0]?.props[0]
  assert.equal(prop?.type, 'boolean')
  assert.equal(prop?.optional, true)
  assert.equal(prop?.origin, 'own')
})
