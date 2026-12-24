import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

import type { ComponentProp } from '#/lib/loaders/components/types.ts'

import { finalizeComponentProps } from './prop-model.ts'
import { extractProps } from './props.ts'
import { extractVariants, formatStringLiteral } from './recipe.ts'
import { extractTypeScriptProps } from './ts-fallback.ts'
import { extractTypeDeclarations, getModuleContext, readPartComment, resolvePropsForExport } from './ts-project.ts'
import { UnresolvedReflectionError } from './typedoc/reader.ts'
import type { ComponentFramework, TypedocReader } from './types.ts'

interface Fixture {
  framework: ComponentFramework
  cleanup: () => void
}

function createFixture(files: Record<string, string>): Fixture {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'yaniverse-docs-scripts-'))
  for (const [relative, content] of Object.entries(files)) {
    const file = path.join(root, relative)
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, content, 'utf-8')
  }
  const uiDir = path.join(root, 'ui')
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
      include: ['ui/**/*.ts'],
    }),
  )
  const isComponentValue = (value: unknown): value is Record<string, unknown> => value !== null
  const framework: ComponentFramework = {
    componentDir: uiDir,
    tsconfigPath,
    typedocJson: path.join(root, 'typedoc.gen.json'),
    loadRuntimeModule: async () => ({}),
    isComponentValue,
    isPublicExportName: () => true,
    isDeferredTypeName: (name) => /^Use[A-Z0-9]/.test(name) || /ContextProps$/.test(name),
    classifySource: (fileName) => (fileName.startsWith(uiDir) ? 'own' : undefined),
  }
  return {
    framework,
    cleanup: () => fs.rmSync(root, { recursive: true, force: true }),
  }
}

function prop(overrides: Partial<ComponentProp> = {}): ComponentProp {
  return {
    name: 'value',
    origin: 'own',
    type: 'string',
    optional: true,
    description: '',
    ...overrides,
  }
}

function fakeReader(findPropsReflection: () => never): TypedocReader {
  return {
    getRoot: () => {
      throw new Error('unused')
    },
    getModules: () => [],
    resolveReflectionById: () => undefined,
    findPropsReflection,
    findComponentReflection: () => {
      throw new Error('unused')
    },
  }
}

test('finalizeComponentProps sorts and enforces the props contract', () => {
  const sorted = finalizeComponentProps(
    [prop({ name: 'zeta', defaultValue: '1' }), prop({ name: 'alpha', description: 'a' })],
    'gen:docs test',
  )
  assert.deepEqual(
    sorted.map((item) => item.name),
    ['alpha', 'zeta'],
  )
  assert.deepEqual(finalizeComponentProps([], 'gen:docs empty'), [])
  assert.throws(
    () => finalizeComponentProps([prop({ name: 'dup' }), prop({ name: 'dup' })], 'gen:docs test'),
    /prop 重复：dup/,
  )
  assert.throws(() => finalizeComponentProps([prop({ name: 'bad', type: '   ' })], 'gen:docs test'), /type 为空/)
})

test('extractProps only falls back on unresolved reflections and preserves ordinary errors', (t) => {
  const fixture = createFixture({
    'ui/alpha/index.ts': `
interface TargetProps {
  /** base prop */
  base?: string
}
function Target(props: TargetProps) { return props }
export { type TargetProps as AliasA, type TargetProps as AliasB }
export const Alpha = Object.assign(Target, {})
`,
  })
  t.after(fixture.cleanup)

  const unresolved = fakeReader(() => {
    throw new UnresolvedReflectionError('missing reflection')
  })
  const fallback = extractProps({
    reader: unresolved,
    framework: fixture.framework,
    component: 'alpha',
    propsNames: ['AliasA'],
    exportName: 'Alpha',
  })
  assert.equal(fallback.usedFallback, true)
  assert.deepEqual(
    fallback.props.map((item) => item.name),
    ['base'],
  )

  const broken = fakeReader(() => {
    throw new Error('boom')
  })
  assert.throws(
    () =>
      extractProps({
        reader: broken,
        framework: fixture.framework,
        component: 'alpha',
        propsNames: ['AliasA'],
        exportName: 'Alpha',
      }),
    /boom/,
  )
})

test('ts-project resolves multiple exported aliases and follows Object.assign target docs', (t) => {
  const fixture = createFixture({
    'ui/alpha/index.ts': `
interface TargetProps {
  /** base prop */
  base?: string
}
/** target doc
 * @element div
 */
function Target(props: TargetProps) { return props }
export { type TargetProps as AliasA, type TargetProps as AliasB }
/** wrapper doc */
export const Alpha = Object.assign(Target, {})
`,
  })
  t.after(fixture.cleanup)

  const ctx = getModuleContext(fixture.framework, 'alpha')
  const ref = resolvePropsForExport(ctx, 'Alpha')
  assert.ok(ref)
  assert.deepEqual([...ref.names].sort(), ['AliasA', 'AliasB'])
  assert.deepEqual(
    extractTypeScriptProps(fixture.framework, 'alpha', 'Alpha').map((item) => item.name),
    ['base'],
  )
  const comment = readPartComment(ctx, ctx.byName.get('Alpha')!)
  assert.equal(comment.element, 'div')
  assert.match(comment.text, /target doc/)
})

test('local assign is not mistaken for Object.assign', (t) => {
  const fixture = createFixture({
    'ui/alpha/index.ts': `
interface TargetProps {
  base?: string
}
/** target doc
 * @element div
 */
function Target(props: TargetProps) { return props }
/** wrapper doc */
function assign<T>(target: T): T { return target }
export const Alpha = assign(Target)
`,
  })
  t.after(fixture.cleanup)

  const ctx = getModuleContext(fixture.framework, 'alpha')
  const comment = readPartComment(ctx, ctx.byName.get('Alpha')!)
  assert.equal(comment.element, undefined)
  assert.doesNotMatch(comment.text, /target doc/)
  assert.deepEqual(
    extractTypeScriptProps(fixture.framework, 'alpha', 'Alpha').map((item) => item.name),
    ['base'],
  )
})

test('TS fallback expands union props across branches', (t) => {
  const fixture = createFixture({
    'ui/group/index.ts': `
interface FirstProps {
  alpha?: string
}
interface SecondProps {
  beta?: number
}
type GroupProps = FirstProps | SecondProps
function Group(props: GroupProps) { return props }
export { type GroupProps }
export const GroupExport = Group
`,
  })
  t.after(fixture.cleanup)

  const props = extractTypeScriptProps(fixture.framework, 'group', 'GroupExport')
  assert.deepEqual(
    props.map((item) => item.name),
    ['alpha', 'beta'],
  )
})

test('TS fallback renders union types in deterministic order', (t) => {
  const fixture = createFixture({
    'ui/union/index.ts': `
interface UnionProps {
  size?: 'md' | 'sm' | 'lg'
  count?: 10 | 2 | 1
  maybe?: string | null
  enabled?: boolean
}
function Union(props: UnionProps) { return props }
export { type UnionProps }
export const UnionExport = Union
`,
  })
  t.after(fixture.cleanup)

  const props = extractTypeScriptProps(fixture.framework, 'union', 'UnionExport')
  const typeOf = (name: string): string | undefined => props.find((item) => item.name === name)?.type
  assert.equal(typeOf('size'), '"lg" | "md" | "sm" | undefined')
  assert.equal(typeOf('count'), '1 | 2 | 10 | undefined')
  assert.equal(typeOf('maybe'), 'string | null | undefined')
  assert.equal(typeOf('enabled'), 'boolean | undefined')
})

test('TS fallback failure reports component declaration and candidate types', (t) => {
  const fixture = createFixture({
    'ui/broken/index.ts': `
export interface SomeProps {
  foo?: string
}
export const Broken = { not: 'a component' }
`,
  })
  t.after(fixture.cleanup)

  assert.throws(
    () => extractTypeScriptProps(fixture.framework, 'broken', 'Broken'),
    (error: unknown) => {
      assert.ok(error instanceof Error)
      assert.match(error.message, /组件声明/)
      assert.match(error.message, /候选类型/)
      assert.match(error.message, /SomeProps/)
      assert.match(error.message, /index\.ts:\d+/)
      return true
    },
  )
})

test('extractTypeDeclarations keeps merged declarations and excludes deferred and part props', (t) => {
  const fixture = createFixture({
    'ui/types/index.ts': `
export interface Merged {
  a?: string
}
export interface Merged {
  b?: number
}
interface Original {
  x?: string
}
export { type Original as Renamed }
export interface DeferredContextProps {
  bad?: string
}
export function Comp(props: Merged) { return props }
`,
  })
  t.after(fixture.cleanup)

  const ctx = getModuleContext(fixture.framework, 'types')
  const allTypes = extractTypeDeclarations(ctx, new Set(), fixture.framework.isDeferredTypeName)
  assert.match(allTypes.Merged?.code ?? '', /interface Merged \{\s*a\?: string\s*\}/)
  assert.match(allTypes.Merged?.code ?? '', /interface Merged \{\s*b\?: number\s*\}/)
  assert.equal(allTypes.Merged?.code.includes('\n\n'), true)
  assert.match(allTypes.Renamed?.code ?? '', /interface Original/)
  assert.equal(allTypes.DeferredContextProps, undefined)

  const partRef = resolvePropsForExport(ctx, 'Comp')
  assert.ok(partRef)
  const withoutPartProps = extractTypeDeclarations(ctx, new Set([partRef.sym]), fixture.framework.isDeferredTypeName)
  assert.equal(withoutPartProps.Merged, undefined)
  assert.ok(withoutPartProps.Renamed)
})

test('recipe axis literal escaping is shared by defaults and fallback', () => {
  assert.equal(formatStringLiteral("a'b\\c\n"), "'a\\'b\\\\c\\n'")
  const variants = extractVariants({
    variants: { intent: { primary: {}, secondary: {} } },
    defaultVariants: { intent: "a'b" },
  })
  assert.equal(variants[0]?.defaultValue, "'a\\'b'")
})
