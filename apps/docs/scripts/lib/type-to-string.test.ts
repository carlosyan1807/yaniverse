import assert from 'node:assert/strict'
import test from 'node:test'

import type { JSONOutput } from 'typedoc'

import { typeToString } from './type-to-string.ts'

function type(value: unknown): string {
  return typeToString(value as JSONOutput.SomeType)
}

test('typeToString renders literal, composite and reference types', () => {
  assert.equal(typeToString(undefined), 'unknown')
  assert.equal(type({ type: 'intrinsic', name: 'string' }), 'string')
  assert.equal(type({ type: 'literal', value: "a'b" }), "'a'b'")
  assert.equal(type({ type: 'literal', value: 3 }), '3')
  assert.equal(
    type({
      type: 'union',
      types: [
        { type: 'literal', value: 'sm' },
        { type: 'literal', value: 'md' },
      ],
    }),
    "'md' | 'sm'",
  )
  assert.equal(
    type({
      type: 'intersection',
      types: [
        { type: 'intrinsic', name: 'A' },
        { type: 'intrinsic', name: 'B' },
      ],
    }),
    'A & B',
  )
  assert.equal(type({ type: 'array', elementType: { type: 'intrinsic', name: 'string' } }), 'string[]')
  assert.equal(
    type({
      type: 'tuple',
      elements: [
        { type: 'intrinsic', name: 'string' },
        { type: 'intrinsic', name: 'number' },
      ],
    }),
    '[string, number]',
  )
})

test('typeToString resolves reference names and omits unresolved type parameters', () => {
  assert.equal(type({ type: 'reference', target: { qualifiedName: 'import("x").Foo' } }), 'Foo')
  assert.equal(type({ type: 'reference', name: 'Bar', target: -1 }), 'Bar')
  assert.equal(type({ type: 'reference', target: { qualifiedName: 'Foo' } }), 'Foo')
  assert.equal(
    type({
      type: 'reference',
      name: 'ValueChangeDetails',
      typeArguments: [{ type: 'reference', name: 'T', refersToTypeParameter: true }],
    }),
    'ValueChangeDetails',
  )
  assert.equal(
    type({
      type: 'reference',
      name: 'Wrapper',
      typeArguments: [{ type: 'intrinsic', name: 'string' }],
    }),
    'Wrapper<string>',
  )
})

test('typeToString sorts union members with numeric and tail ordering', () => {
  assert.equal(
    type({
      type: 'union',
      types: [
        { type: 'intrinsic', name: 'string' },
        { type: 'literal', value: 'b' },
        { type: 'literal', value: 10 },
        { type: 'intrinsic', name: 'null' },
        { type: 'literal', value: 'a' },
        { type: 'literal', value: 2 },
        { type: 'intrinsic', name: 'undefined' },
      ],
    }),
    "'a' | 'b' | 2 | 10 | string | null | undefined",
  )
})

test('typeToString renders operators and reflection call/object shapes, rejecting unknown kinds', () => {
  assert.equal(
    type({
      type: 'typeOperator',
      operator: 'readonly',
      target: { type: 'array', elementType: { type: 'intrinsic', name: 'string' } },
    }),
    'readonly string[]',
  )
  assert.equal(
    type({
      type: 'reflection',
      declaration: {
        signatures: [
          {
            parameters: [{ name: 'value', type: { type: 'intrinsic', name: 'string' } }],
            type: { type: 'intrinsic', name: 'void' },
          },
        ],
      },
    }),
    '(value: string) => void',
  )
  assert.equal(
    type({
      type: 'reflection',
      declaration: {
        children: [{ name: 'a' }, { name: 'b' }],
      },
    }),
    '{ a; b }',
  )
  assert.equal(type({ type: 'reflection', declaration: {} }), 'object')
  assert.throws(() => type({ type: 'bogus' }), /未覆盖的 typedoc type 形态/)
})

test('typeToString renders tuple members, rest, template, indexed access, query and mapped types', () => {
  assert.equal(
    type({
      type: 'tuple',
      elements: [
        { type: 'intrinsic', name: 'string' },
        { type: 'namedTupleMember', name: 'value', isOptional: true, element: { type: 'intrinsic', name: 'number' } },
      ],
    }),
    '[string, value?: number]',
  )
  assert.equal(
    type({
      type: 'tuple',
      elements: [{ type: 'rest', elementType: { type: 'array', elementType: { type: 'intrinsic', name: 'string' } } }],
    }),
    '[...string[]]',
  )
  assert.equal(
    type({
      type: 'templateLiteral',
      head: 'data-',
      tail: [[{ type: 'intrinsic', name: 'string' }, '-x']],
    }),
    `data-\${string}-x`,
  )
  assert.equal(
    type({
      type: 'indexedAccess',
      objectType: { type: 'reference', name: 'Foo' },
      indexType: { type: 'typeOperator', operator: 'keyof', target: { type: 'reference', name: 'Bar' } },
    }),
    'Foo[keyof Bar]',
  )
  assert.equal(type({ type: 'query', queryType: { type: 'reference', name: 'CONST' } }), 'typeof CONST')
  assert.equal(
    type({
      type: 'mapped',
      parameter: 'K',
      parameterType: { type: 'reference', name: 'Keys' },
      templateType: { type: 'reference', name: 'Value' },
      readonlyModifier: '+',
      optionalModifier: '+',
      nameType: { type: 'intrinsic', name: 'string' },
    }),
    '{ readonly [K in Keys as string]?: Value }',
  )
})
