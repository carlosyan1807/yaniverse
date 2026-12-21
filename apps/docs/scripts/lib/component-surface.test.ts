import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

import { getComponentSurface } from './component-surface.ts'
import type { ComponentFramework, RuntimeComponentValue } from './types.ts'

interface Fixture {
  framework: ComponentFramework
  cleanup: () => void
}

function createFixture(
  files: Record<string, string>,
  runtimeModules: Record<string, Record<string, unknown>>,
): Fixture {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'yaniverse-docs-surface-'))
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
  const isComponentValue = (value: unknown): value is RuntimeComponentValue =>
    typeof value === 'function' || (typeof value === 'object' && value !== null)
  const framework: ComponentFramework = {
    componentDir: uiDir,
    tsconfigPath,
    typedocJson: path.join(root, 'typedoc.gen.json'),
    loadRuntimeModule: async (component) => runtimeModules[component] ?? {},
    isComponentValue,
    isPublicExportName: (name, value) =>
      /^[A-Z]/.test(name) && !/^use[A-Z0-9]/.test(name) && !/Context$/.test(name) && isComponentValue(value),
    isDeferredTypeName: (name) => /^Use[A-Z0-9]/.test(name) || /ContextProps$/.test(name),
    classifySource: (fileName) => (fileName.startsWith(uiDir) ? 'own' : undefined),
  }
  return {
    framework,
    cleanup: () => fs.rmSync(root, { recursive: true, force: true }),
  }
}

test('component surface merges same-identity Root and collects standalone parts and types', async (t) => {
  const main = function Alpha() {}
  Object.assign(main, { Root: main })
  const extra = function AlphaExtra() {}
  const fixture = createFixture(
    {
      'ui/alpha/index.ts': `
/** 主组件
 * @element div
 */
export function Alpha(props: AlphaProps) { return props }
export interface AlphaProps { size?: string }
/** 独立组件
 * @element button
 */
export function AlphaExtra(props: AlphaExtraProps) { return props }
export interface AlphaExtraProps { kind?: 'a' | 'b' }
export interface AlphaTranslations { title: string }
export interface AlphaContextProps { hidden?: string }
export interface UseAlphaState { hidden?: string }
`,
    },
    {
      alpha: { Alpha: main, AlphaRoot: main, AlphaExtra: extra },
    },
  )
  t.after(fixture.cleanup)

  const surface = await getComponentSurface(fixture.framework, 'alpha')
  assert.deepEqual(
    surface.parts.map((part) => ({
      name: part.name,
      exportName: part.exportName,
      propsNames: part.propsNames,
      description: part.description,
      element: part.element,
      standalone: part.standalone ?? false,
    })),
    [
      {
        name: 'Alpha',
        exportName: 'Alpha',
        propsNames: ['AlphaProps'],
        description: '主组件',
        element: 'div',
        standalone: false,
      },
      {
        name: 'AlphaExtra',
        exportName: 'AlphaExtra',
        propsNames: ['AlphaExtraProps'],
        description: '独立组件',
        element: 'button',
        standalone: true,
      },
    ],
  )
  assert.deepEqual(Object.keys(surface.types), ['AlphaTranslations'])
})

test('component surface keeps a distinct Root part with its own props and comment', async (t) => {
  const main = function Beta() {}
  const root = function BetaRoot() {}
  Object.assign(main, { Root: root })
  const fixture = createFixture(
    {
      'ui/beta/index.ts': `
/** 主组件
 * @element div
 */
export function Beta(props: BetaProps) { return props }
export interface BetaProps { mode?: string }
/** 根 part
 * @element section
 */
export function BetaRoot(props: BetaRootProps) { return props }
export interface BetaRootProps { open?: boolean }
`,
    },
    {
      beta: { Beta: main, BetaRoot: root },
    },
  )
  t.after(fixture.cleanup)

  const surface = await getComponentSurface(fixture.framework, 'beta')
  assert.deepEqual(
    surface.parts.map((part) => ({
      name: part.name,
      exportName: part.exportName,
      propsNames: part.propsNames,
      description: part.description,
      element: part.element,
      standalone: part.standalone ?? false,
    })),
    [
      {
        name: 'Beta',
        exportName: 'Beta',
        propsNames: ['BetaProps'],
        description: '主组件',
        element: 'div',
        standalone: false,
      },
      {
        name: 'Root',
        exportName: 'BetaRoot',
        propsNames: ['BetaRootProps'],
        description: '根 part',
        element: 'section',
        standalone: false,
      },
    ],
  )
  assert.deepEqual(surface.types, {})
})

test('component surface reports a missing main component export', async (t) => {
  const fixture = createFixture({ 'ui/empty/index.ts': 'export const empty = 1\n' }, {})
  t.after(fixture.cleanup)
  await assert.rejects(getComponentSurface(fixture.framework, 'empty'), /缺少主组件导出 Empty/)
})
