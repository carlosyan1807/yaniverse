/**
 * React 提取器适配：只放 React 专属路径、运行时守卫与来源判定。
 *
 * 共享提取层不直接认识 React；新增 Vue 提取器时按同一接口提供 framework 即可。
 */

import path from 'node:path'

import { isArray, isFunction, isObject } from '@yaniverse/toolkit'

import type { ComponentPropOrigin } from '#/lib/loaders/components/types.ts'

import type {
  CatalogOutputConfig,
  ComponentFramework,
  ComponentPropOriginClassifier,
  RuntimeComponentValue,
} from '../types.ts'

const DOCS_ROOT = path.resolve(import.meta.dirname, '../../..')
const REPO_ROOT = path.resolve(DOCS_ROOT, '../..')
const REACT_UI_ROOT = path.join(REPO_ROOT, 'packages/react/src/components/ui')
const REACT_COMPONENT_SOURCE_DIR = 'packages/react/src/components/ui'
const REACT_TYPEDOC_COMPONENTS = [
  'avatar',
  'button',
  'chip',
  'select',
  'table',
  'tabs',
  'menu',
  'switch',
  'item-content',
]
const REACT_TYPEDOC_COMPONENT_ENTRIES = REACT_TYPEDOC_COMPONENTS.map((component) =>
  path.join(REACT_UI_ROOT, component, 'index.ts'),
)
const REACT_TSCONFIG = path.join(REPO_ROOT, 'packages/react/tsconfig.json')
const REACT_TYPEDOC_JSON = path.resolve(DOCS_ROOT, '.cache/typedoc/react.gen.json')
const REACT_CATALOG_DIR = path.resolve(DOCS_ROOT, 'src/catalog/react/components')
const REACT_SCHEMA_PATH = path.resolve(DOCS_ROOT, 'src/catalog/schema/components.gen.json')
const REACT_FRAMEWORK_OVERRIDES_DIR = path.resolve(DOCS_ROOT, 'src/catalog/react')
const REACT_FRAMEWORK_SCHEMA_PATH = path.resolve(DOCS_ROOT, 'src/catalog/schema/framework.gen.json')
const REACT_HOOKS_ENTRY = path.join(REPO_ROOT, 'packages/react/src/hooks/index.ts')
const REACT_UTILS_ENTRY = path.join(REPO_ROOT, 'packages/react/src/utils/index.ts')
const REACT_HOOKS_SOURCE = 'packages/react/src/hooks/index.ts'
const REACT_UTILS_SOURCE = 'packages/react/src/utils/index.ts'

let reactPromise: Promise<void> | undefined

async function ensureReact(): Promise<void> {
  if (!reactPromise) {
    reactPromise = import('react')
      .then((react) => {
        if (!Reflect.get(globalThis, 'React')) Object.assign(globalThis, { React: react })
      })
      .catch((error: unknown) => {
        reactPromise = undefined
        throw new Error(`gen:docs 加载 react 失败：${errorMessage(error)}`, { cause: error })
      })
  }
  await reactPromise
}

function isExportNamespace(value: unknown): value is Record<string, unknown> {
  return isObject(value) && !isArray(value)
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

async function loadReactComponentModule(component: string): Promise<Record<string, unknown>> {
  const modPath = path.join(REACT_UI_ROOT, component, 'index.ts')
  try {
    await ensureReact()
    const loaded: unknown = await import(modPath)
    if (!isExportNamespace(loaded)) throw new Error('模块导出不是命名空间对象')
    return loaded
  } catch (error) {
    throw new Error(`gen:docs import ${modPath} 失败：${errorMessage(error)}`, { cause: error })
  }
}

/** 运行时 React 组件值：函数或带非 Context $$typeof 的对象。 */
function isReactComponentValue(value: unknown): value is RuntimeComponentValue {
  if (isFunction(value)) return true
  if (!isObject(value) || !('$$typeof' in value)) return false
  const type = value.$$typeof
  return (
    type !== Symbol.for('react.context') &&
    type !== Symbol.for('react.provider') &&
    type !== Symbol.for('react.consumer')
  )
}

function isReactPublicExportName(name: string, value: unknown): boolean {
  return /^[A-Z]/.test(name) && !/^use[A-Z0-9]/.test(name) && !/Context$/.test(name) && isReactComponentValue(value)
}

function isReactDeferredTypeName(name: string): boolean {
  return /^Use[A-Z0-9]/.test(name) || /ContextProps$/.test(name)
}

const classifyReactSource: ComponentPropOriginClassifier = (fileName): ComponentPropOrigin | undefined => {
  if (fileName.includes('@ark-ui')) return 'ark'
  if (fileName.includes('@zag-js')) return 'zag'
  if (fileName.includes('packages/react/src/')) return 'own'
  return undefined
}

export const reactFramework: ComponentFramework = {
  componentDir: REACT_UI_ROOT,
  componentSourceDir: REACT_COMPONENT_SOURCE_DIR,
  componentEntryPoints: REACT_TYPEDOC_COMPONENT_ENTRIES,
  tsconfigPath: REACT_TSCONFIG,
  typedocJson: REACT_TYPEDOC_JSON,
  loadRuntimeModule: loadReactComponentModule,
  isComponentValue: isReactComponentValue,
  isPublicExportName: isReactPublicExportName,
  isDeferredTypeName: isReactDeferredTypeName,
  classifySource: classifyReactSource,
}

export const reactCatalog: CatalogOutputConfig = {
  framework: 'react',
  catalogDir: REACT_CATALOG_DIR,
  catalogFile: 'react.gen.json',
  schemaPath: REACT_SCHEMA_PATH,
  schemaDirective: '# yaml-language-server: $schema=../../../schema/components.gen.json',
  reportRoot: 'apps/docs/src/catalog/react/components',
  frameworkOverridesDir: REACT_FRAMEWORK_OVERRIDES_DIR,
  frameworkSchemaPath: REACT_FRAMEWORK_SCHEMA_PATH,
  frameworkSchemaDirective: '# yaml-language-server: $schema=../schema/framework.gen.json',
  frameworkReportRoot: 'apps/docs/src/catalog/react',
  exampleRoots: [{ directory: REACT_CATALOG_DIR, framework: 'react' }],
  domainApis: [
    {
      name: 'hooks',
      sourceFile: REACT_HOOKS_SOURCE,
      tsEntry: REACT_HOOKS_ENTRY,
      outputPath: path.resolve(DOCS_ROOT, 'src/catalog/react/hooks/data.gen.json'),
    },
    {
      name: 'utils',
      sourceFile: REACT_UTILS_SOURCE,
      tsEntry: REACT_UTILS_ENTRY,
      outputPath: path.resolve(DOCS_ROOT, 'src/catalog/react/utils/data.gen.json'),
    },
  ],
}
