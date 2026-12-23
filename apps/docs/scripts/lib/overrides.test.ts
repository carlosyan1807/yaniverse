import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

import type { ComponentApi } from '#/lib/loaders/components/types.ts'

import { validateOverrides } from './overrides.ts'
import type { CatalogOutputConfig } from './types.ts'

const DIRECTIVE = '# yaml-language-server: $schema=../../../schema/components.gen.json'
const FRAMEWORK_DIRECTIVE = '# yaml-language-server: $schema=../schema/framework.gen.json'

function createCatalog(root: string): CatalogOutputConfig {
  return {
    framework: 'react',
    catalogDir: path.join(root, 'components'),
    catalogFile: 'react.gen.json',
    schemaPath: path.join(root, 'schema', 'components.gen.json'),
    schemaDirective: DIRECTIVE,
    reportRoot: 'catalog',
    frameworkOverridesDir: path.join(root, 'framework'),
    frameworkSchemaPath: path.join(root, 'schema', 'framework.gen.json'),
    frameworkSchemaDirective: FRAMEWORK_DIRECTIVE,
    frameworkReportRoot: 'catalog/framework',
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
  const catalog = createCatalog(root)
  writeOverride(
    path.join(catalog.catalogDir, 'alpha'),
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
  assert.doesNotThrow(() => validateOverrides(catalog, ['en', 'zh'], [api('alpha')]))
})

test('validateOverrides reports language, directive and reference failures together', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'yaniverse-docs-overrides-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  const catalog = createCatalog(root)
  writeOverride(
    path.join(catalog.catalogDir, 'alpha'),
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
    assert.throws(() => validateOverrides(catalog, ['en', 'zh'], [api('alpha')]), /覆盖层校验失败（5 处）/)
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
  const catalog = createCatalog(root)
  writeOverride(path.join(catalog.catalogDir, 'ghost'), 'overrides.en.yaml', `${DIRECTIVE}\n`)
  const { result, output } = captureConsoleError(() => {
    assert.throws(() => validateOverrides(catalog, ['en', 'zh'], []), /覆盖层校验失败（1 处）/)
    return true
  })
  assert.equal(result, true)
  assert.match(output, /同目录没有 react\.gen\.json/)
})

test('validateOverrides accepts valid framework shared overrides', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'yaniverse-docs-overrides-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  const catalog = createCatalog(root)
  fs.mkdirSync(catalog.catalogDir, { recursive: true })
  writeOverride(
    catalog.frameworkOverridesDir,
    'overrides.en.yaml',
    `${FRAMEWORK_DIRECTIVE}
componentProps:
  variant:
    description: 共享说明
`,
  )
  assert.doesNotThrow(() => validateOverrides(catalog, ['en'], [api('alpha')]))
})

test('validateOverrides reports framework language, directive and unknown prop failures together', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'yaniverse-docs-overrides-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  const catalog = createCatalog(root)
  fs.mkdirSync(catalog.catalogDir, { recursive: true })
  writeOverride(
    catalog.frameworkOverridesDir,
    'overrides.fr.yaml',
    `# wrong directive
componentProps:
  unknownProp:
    description: 不存在
`,
  )
  const { result, output } = captureConsoleError(() => {
    assert.throws(() => validateOverrides(catalog, ['en'], [api('alpha')]), /覆盖层校验失败（3 处）/)
    return true
  })
  assert.equal(result, true)
  assert.match(output, /语言后缀「fr」/)
  assert.match(output, /首行 schema 指令/)
  assert.match(output, /componentProps\.unknownProp 不在/)
})

test('validateOverrides rejects unknown keys in framework overrides', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'yaniverse-docs-overrides-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  const catalog = createCatalog(root)
  fs.mkdirSync(catalog.catalogDir, { recursive: true })
  writeOverride(
    catalog.frameworkOverridesDir,
    'overrides.en.yaml',
    `${FRAMEWORK_DIRECTIVE}
componentProps:
  variant:
    type: string
`,
  )
  const { result, output } = captureConsoleError(() => {
    assert.throws(() => validateOverrides(catalog, ['en'], [api('alpha')]), /覆盖层校验失败（2 处）/)
    return true
  })
  assert.equal(result, true)
  assert.match(output, /componentProps\.variant\.description/)
  assert.match(output, /Unrecognized key: "type"/)
})
