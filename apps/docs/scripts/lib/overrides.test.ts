import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

import type { ComponentApi } from '#/lib/loaders/components/types.ts'

import { validateOverrides } from './overrides.ts'
import type { CatalogOutputConfig } from './types.ts'

const DIRECTIVE = '# yaml-language-server: $schema=../../../schema/components.json'

function createCatalog(root: string): CatalogOutputConfig {
  return {
    framework: 'react',
    catalogDir: root,
    catalogFile: 'react.json',
    schemaPath: path.join(root, 'schema.json'),
    schemaDirective: DIRECTIVE,
    reportRoot: 'catalog',
    exampleRoots: [],
  }
}

function api(component: string): ComponentApi {
  return {
    component,
    variants: [
      {
        axis: 'intent',
        type: '',
        values: ['primary'],
        description: '',
      },
    ],
    parts: [
      {
        name: 'Alpha',
        description: '',
        props: [
          {
            name: 'variant',
            origin: 'own',
            type: 'string',
            optional: true,
            description: '',
          },
        ],
      },
    ],
    types: {},
  }
}

function writeOverride(dir: string, file: string, content: string): void {
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, file), content, 'utf-8')
}

function captureConsoleError<T>(run: () => T): { result: T; output: string } {
  const lines: string[] = []
  const original = console.error
  console.error = (...args: unknown[]) => {
    lines.push(args.map((arg) => String(arg)).join(' '))
  }
  try {
    return { result: run(), output: lines.join('\n') }
  } finally {
    console.error = original
  }
}

test('validateOverrides accepts a valid override file', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'yaniverse-docs-overrides-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  writeOverride(
    path.join(root, 'alpha'),
    'overrides.en.yaml',
    `${DIRECTIVE}
parts:
  Alpha:
    props:
      variant:
        description: 覆盖说明
variants:
  intent:
    description: 意图覆盖
`,
  )
  assert.doesNotThrow(() => validateOverrides(createCatalog(root), ['en', 'zh'], [api('alpha')]))
})

test('validateOverrides reports language, directive and reference failures together', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'yaniverse-docs-overrides-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  writeOverride(
    path.join(root, 'alpha'),
    'overrides.fr.yaml',
    `# wrong directive
parts:
  Nope:
    props:
      x: {}
  Alpha:
    props:
      bad: {}
variants:
  wrongAxis: {}
`,
  )
  let output = ''
  const original = console.error
  console.error = (...args: unknown[]) => {
    output += `${args.map((arg) => String(arg)).join(' ')}\n`
  }
  try {
    assert.throws(() => validateOverrides(createCatalog(root), ['en', 'zh'], [api('alpha')]), /覆盖层校验失败（5 处）/)
  } finally {
    console.error = original
  }
  assert.match(output, /语言后缀「fr」/)
  assert.match(output, /首行 schema 指令/)
  assert.match(output, /parts\.Nope 不存在/)
  assert.match(output, /parts\.Alpha\.props\.bad 不在/)
  assert.match(output, /variants\.wrongAxis 不在/)
})

test('validateOverrides requires the component catalog when resolving references', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'yaniverse-docs-overrides-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  writeOverride(path.join(root, 'ghost'), 'overrides.en.yaml', `${DIRECTIVE}\n`)
  const { result, output } = captureConsoleError(() => {
    assert.throws(() => validateOverrides(createCatalog(root), ['en', 'zh'], []), /覆盖层校验失败（1 处）/)
    return true
  })
  assert.equal(result, true)
  assert.match(output, /同目录没有 react\.json/)
})
