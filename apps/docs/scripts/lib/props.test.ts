import assert from 'node:assert/strict'
import test from 'node:test'

import type { JSONOutput } from 'typedoc'

import { extractProps } from './props.ts'
import { UnresolvedReflectionError } from './typedoc/reader.ts'
import type { ComponentFramework, RuntimeComponentValue, TypedocReader } from './types.ts'

const framework: ComponentFramework = {
  componentDir: '/repo/packages/react/src/components/ui',
  tsconfigPath: '/repo/packages/react/tsconfig.json',
  typedocJson: '/repo/apps/docs/.cache/typedoc/react.gen.json',
  loadRuntimeModule: async () => ({}),
  isComponentValue: (value: unknown): value is RuntimeComponentValue => typeof value === 'function',
  isPublicExportName: () => true,
  isDeferredTypeName: () => false,
  classifySource: (fileName) => (fileName.includes('/ui/') ? 'own' : fileName.includes('@ark-ui') ? 'ark' : undefined),
}

function declaration(value: unknown): JSONOutput.DeclarationReflection {
  return value as unknown as JSONOutput.DeclarationReflection
}

function readerWith(
  propsReflection: JSONOutput.DeclarationReflection | undefined,
  componentReflection?: JSONOutput.DeclarationReflection,
): TypedocReader {
  return {
    getRoot: () => ({ children: [] }) as unknown as JSONOutput.ProjectReflection,
    getModules: () => [],
    resolveReflectionById: () => undefined,
    findPropsReflection: () => {
      if (!propsReflection) throw new UnresolvedReflectionError('missing props')
      return propsReflection
    },
    findComponentReflection: () => {
      if (!componentReflection) throw new Error('unused component reflection')
      return componentReflection
    },
  }
}

test('extractProps decodes TypeDoc props, comments and filters hidden/external props', () => {
  const prop = (name: string, overrides: Record<string, unknown> = {}) =>
    declaration({
      id: 10,
      name,
      variant: 'declaration',
      kind: 1024,
      flags: { isOptional: true },
      type: { type: 'intrinsic', name: 'string' },
      sources: [{ fileName: '/repo/packages/react/src/components/ui/alpha/index.ts' }],
      ...overrides,
    })
  const reflection = declaration({
    id: 1,
    name: 'AlphaProps',
    variant: 'declaration',
    kind: 256,
    children: [
      prop('className'),
      prop('asChild', {
        comment: { summary: [{ kind: 'text', text: '不应保留的说明' }] },
      }),
      prop('external', {
        sources: [{ fileName: '/repo/node_modules/other/index.d.ts' }],
      }),
      prop('size', {
        comment: {
          summary: [{ kind: 'text', text: '尺寸' }],
          blockTags: [
            { tag: '@defaultValue', content: [{ kind: 'text', text: '`sm`' }] },
            { tag: '@since', content: [{ kind: 'text', text: '1.2.0' }] },
            { tag: '@deprecated', content: [{ kind: 'text', text: '不要用' }] },
          ],
        },
      }),
      prop('zeta'),
    ],
  })
  const result = extractProps({
    reader: readerWith(reflection),
    framework,
    component: 'alpha',
    propsNames: ['AlphaProps'],
    exportName: 'Alpha',
  })
  assert.equal(result.usedFallback, false)
  assert.deepEqual(
    result.props.map((item) => item.name),
    ['asChild', 'size', 'zeta'],
  )
  const asChild = result.props.find((item) => item.name === 'asChild')
  assert.equal(asChild?.description, '')
  const size = result.props.find((item) => item.name === 'size')
  assert.deepEqual(size, {
    name: 'size',
    origin: 'own',
    type: 'string',
    optional: true,
    description: '尺寸',
    defaultValue: 'sm',
    since: '1.2.0',
    deprecated: '不要用',
  })
})

test('extractProps uses component reflection when propsNames is empty', () => {
  let inlineExport = ''
  const inlineProps = declaration({
    id: 20,
    name: 'InlineProps',
    variant: 'declaration',
    kind: 256,
    children: [
      declaration({
        id: 21,
        name: 'portal',
        variant: 'declaration',
        kind: 1024,
        flags: { isOptional: true },
        type: { type: 'intrinsic', name: 'boolean' },
        sources: [{ fileName: '/repo/packages/react/src/components/ui/alpha/portal.tsx' }],
      }),
    ],
  })
  const componentReflection = declaration({
    id: 22,
    name: 'Alpha',
    variant: 'declaration',
    kind: 64,
    signatures: [
      {
        parameters: [
          {
            name: 'props',
            type: { type: 'reference', name: 'InlineProps', target: 20 },
          },
        ],
      },
    ],
  })
  const reader: TypedocReader = {
    ...readerWith(undefined, componentReflection),
    resolveReflectionById: (id) => (id === 20 ? inlineProps : undefined),
    findComponentReflection: (_modName, exportName) => {
      inlineExport = exportName
      return componentReflection
    },
  }
  const result = extractProps({
    reader,
    framework,
    component: 'alpha',
    propsNames: [],
    exportName: 'Alpha',
  })
  assert.equal(inlineExport, 'Alpha')
  assert.equal(result.usedFallback, false)
  assert.deepEqual(
    result.props.map((item) => item.name),
    ['portal'],
  )
})
