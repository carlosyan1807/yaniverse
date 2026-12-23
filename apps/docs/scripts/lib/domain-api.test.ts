import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

import type { JSONOutput } from 'typedoc'

import { extractDomainApi } from './domain-api.ts'
import { getFileModuleContext } from './ts-project.ts'
import type { ComponentFramework, TypedocRootModule } from './types.ts'

function declaration(value: unknown): JSONOutput.DeclarationReflection {
  return value as unknown as JSONOutput.DeclarationReflection
}

function createContext(): { framework: ComponentFramework; entry: string; cleanup: () => void } {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'yaniverse-docs-domain-'))
  const entry = path.join(root, 'entry/index.ts')
  fs.mkdirSync(path.dirname(entry), { recursive: true })
  fs.writeFileSync(
    entry,
    [
      'export type Mode = "a" | "b"',
      'export enum Code { Bad = "bad" }',
      'export interface Options { label?: string }',
    ].join('\n'),
    'utf-8',
  )
  const tsconfigPath = path.join(root, 'tsconfig.json')
  fs.writeFileSync(
    tsconfigPath,
    JSON.stringify({
      compilerOptions: {
        target: 'ES2022',
        module: 'ESNext',
        moduleResolution: 'Bundler',
        strict: true,
        noEmit: true,
        skipLibCheck: true,
      },
      include: ['entry/**/*.ts'],
    }),
  )
  const framework: ComponentFramework = {
    componentDir: path.join(root, 'components'),
    tsconfigPath,
    typedocJson: path.join(root, 'react.gen.json'),
    loadRuntimeModule: async () => ({}),
    isComponentValue: (_value: unknown): _value is never => false,
    isPublicExportName: () => false,
    isDeferredTypeName: () => false,
    classifySource: () => undefined,
  }
  return { framework, entry, cleanup: () => fs.rmSync(root, { recursive: true, force: true }) }
}

test('extractDomainApi normalizes function exports and collects public type declarations', (t) => {
  const fixture = createContext()
  t.after(fixture.cleanup)
  const reflection = declaration({
    id: 1,
    name: 'entry',
    variant: 'declaration',
    kind: 2,
    children: [
      declaration({
        id: 2,
        name: 'useThing',
        variant: 'declaration',
        kind: 64,
        signatures: [
          {
            id: 3,
            name: 'useThing',
            variant: 'signature',
            kind: 4096,
            typeParameters: [
              {
                id: 4,
                name: 'T',
                variant: 'typeParam',
                kind: 131072,
                comment: { summary: [{ kind: 'text', text: '类型参数' }] },
              },
            ],
            parameters: [
              {
                id: 5,
                name: 'input',
                variant: 'param',
                kind: 32768,
                flags: { isOptional: true },
                type: { type: 'reference', name: 'Options', target: { qualifiedName: 'Options' } },
                comment: { summary: [{ kind: 'text', text: '输入' }] },
              },
            ],
            type: { type: 'intrinsic', name: 'string' },
            comment: {
              summary: [{ kind: 'text', text: '函数描述' }],
              blockTags: [
                { tag: '@returns', content: [{ kind: 'text', text: '返回描述' }] },
                { tag: '@example', content: [{ kind: 'code', text: '```ts\nuseThing()\n```' }] },
              ],
            },
          },
        ],
      }),
      declaration({
        id: 6,
        name: 'useArrow',
        variant: 'declaration',
        kind: 32,
        comment: {
          summary: [{ kind: 'text', text: '箭头描述' }],
          blockTags: [{ tag: '@example', content: [{ kind: 'code', text: 'useArrow()' }] }],
        },
        type: {
          type: 'reflection',
          declaration: {
            id: 7,
            name: '__type',
            variant: 'declaration',
            kind: 65536,
            signatures: [
              {
                id: 8,
                name: '__type',
                variant: 'signature',
                kind: 4096,
                type: { type: 'intrinsic', name: 'void' },
                comment: { blockTags: [{ tag: '@returns', content: [{ kind: 'text', text: '无' }] }] },
              },
            ],
          },
        },
      }),
      declaration({ id: 9, name: 'Mode', variant: 'declaration', kind: 2097152 }),
      declaration({ id: 10, name: 'Code', variant: 'declaration', kind: 8 }),
    ],
  })
  const module: TypedocRootModule = { name: 'entry', sourceFile: 'entry/index.ts', reflection }
  const ctx = getFileModuleContext(fixture.framework, fixture.entry)
  const api = extractDomainApi(module, ctx)

  assert.deepEqual(Object.keys(api.functions), ['useArrow', 'useThing'])
  const useThing = api.functions.useThing
  assert.ok(useThing)
  assert.equal(useThing.description, '函数描述')
  const signature = useThing.signatures[0]
  assert.ok(signature)
  assert.deepEqual(signature.typeParameters, [{ name: 'T', description: '类型参数' }])
  assert.deepEqual(signature.parameters, [{ name: 'input', type: 'Options', optional: true, description: '输入' }])
  assert.deepEqual(signature.returns, { type: 'string', description: '返回描述' })
  assert.deepEqual(signature.examples, ['```ts\nuseThing()\n```'])
  const useArrow = api.functions.useArrow
  assert.ok(useArrow)
  assert.equal(useArrow.description, '箭头描述')
  assert.deepEqual(useArrow.signatures[0]?.returns, { type: 'void', description: '无' })
  assert.deepEqual(useArrow.signatures[0]?.examples, ['useArrow()'])
  assert.deepEqual(Object.keys(api.types), ['Code', 'Mode', 'Options'])
  assert.match(api.types.Code?.code ?? '', /export enum Code/)
})

test('extractDomainApi fails fast on unsupported export kinds', (t) => {
  const fixture = createContext()
  t.after(fixture.cleanup)
  const reflection = declaration({
    id: 1,
    name: 'entry',
    variant: 'declaration',
    kind: 2,
    children: [declaration({ id: 2, name: 'Klass', variant: 'declaration', kind: 128 })],
  })
  const module: TypedocRootModule = { name: 'entry', sourceFile: 'entry/index.ts', reflection }
  const ctx = getFileModuleContext(fixture.framework, fixture.entry)
  assert.throws(() => extractDomainApi(module, ctx), /形态未支持/)
})
