/**
 * TypeDoc 共享基础配置（脚本驱动，不是 TypeDoc 自动发现的配置文件）。
 *
 * 框架差异（tsconfig / entryPoints / 输出路径）由 `scripts/lib/frameworks/*` 提供，
 * `scripts/lib/typedoc/run.ts` 在此基础上合并并通过 TypeDoc API 运行。
 */

import type { TypeDocOptions } from 'typedoc'
import { OptionDefaults } from 'typedoc'

import { stripStdlib } from './strip-stdlib.ts'

export const baseTypedocOptions = {
  plugin: [stripStdlib],
  entryPointStrategy: 'resolve',
  // @element 是项目自定义 JSDoc block tag；注册后 TypeDoc 不再把它当未知标签。
  blockTags: [...OptionDefaults.blockTags, '@element'],
  excludePrivate: true,
  excludeProtected: true,
  excludeInternal: true,
  sort: ['source-order'],
  emit: 'docs',
  skipErrorChecking: true,
} satisfies TypeDocOptions
