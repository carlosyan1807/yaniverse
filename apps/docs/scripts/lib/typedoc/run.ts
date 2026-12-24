/**
 * TypeDoc 运行封装：用 TypeDoc API 直接执行，不依赖 TypeDoc 的 CLI 配置发现。
 *
 * 共享选项在 `scripts/lib/typedoc/options.ts`；框架只提供 tsconfig、组件入口与
 * `domainApis` 的域入口、以及 raw JSON 输出路径。
 */

import fs from 'node:fs'
import path from 'node:path'

import { Application } from 'typedoc'

import type { CatalogOutputConfig, ComponentFramework } from '../types.ts'
import { baseTypedocOptions } from './options.ts'

export async function runTypedoc(framework: ComponentFramework, catalog: CatalogOutputConfig): Promise<void> {
  if (!framework.componentEntryPoints) {
    throw new Error(`gen TypeDoc 缺少 ${catalog.framework} 的 componentEntryPoints 配置`)
  }
  const entryPoints = [...framework.componentEntryPoints, ...(catalog.domainApis ?? []).map((domain) => domain.tsEntry)]
  fs.mkdirSync(path.dirname(framework.typedocJson), { recursive: true })
  const app = await Application.bootstrapWithPlugins({
    ...baseTypedocOptions,
    tsconfig: framework.tsconfigPath,
    entryPoints,
    outputs: [{ name: 'json', path: framework.typedocJson }],
  })
  const project = await app.convert()
  if (!project) throw new Error(`gen TypeDoc 转换失败（${catalog.framework}）`)
  await app.generateOutputs(project)
}
