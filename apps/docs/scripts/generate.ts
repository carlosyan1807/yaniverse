/**
 * @yaniverse/docs 生成器主控。
 *
 * 统一收敛 docs 侧的生成入口：
 * - `gen [framework...]`：按框架跑 TypeDoc + 数据生成 + 格式化生成物；
 * - `--check`：只校验生成物与源码一致（不写盘）；
 * - `--prune`：生成 + 清理只含生成物的孤儿组件目录；
 * - `--local`：生成本地 docs 数据后一并刷新 timestamps；
 * - `icons` / `examples` / `timestamps`：单独跑对应生成阶段。
 */

import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

import { reactCatalog, reactFramework } from './lib/frameworks/react.ts'
import { runTypedoc } from './lib/typedoc/run.ts'

const DOCS_ROOT = path.resolve(import.meta.dirname, '..')
const FRAMEWORKS = ['react'] as const
const STANDALONE_STAGES = new Set(['icons', 'examples', 'timestamps'])

class UsageError extends Error {}

function printHelp(): void {
  console.log(
    [
      '用法：',
      '  tsx scripts/generate.ts [framework...]          生成 docs 数据（默认全部框架）',
      '  tsx scripts/generate.ts [framework...] --check  校验生成物与源码是否一致',
      '  tsx scripts/generate.ts [framework...] --prune  生成并清理仅含生成物的孤儿目录',
      '  tsx scripts/generate.ts [framework...] --local  生成 docs 数据并刷新 timestamps',
      '  tsx scripts/generate.ts icons|examples|timestamps  单独运行对应生成阶段',
    ].join('\n'),
  )
}

function run(command: string, args: readonly string[]): void {
  const result = spawnSync(command, args, { cwd: DOCS_ROOT, stdio: 'inherit' })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}

function docFormatTargets(): string[] {
  const componentCatalogDir = path.join(DOCS_ROOT, 'src/catalog/react/components')
  const componentFiles = fs
    .readdirSync(componentCatalogDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(componentCatalogDir, entry.name, 'react.gen.json'))
    .filter((file) => fs.existsSync(file))
    .sort()
  return [
    ...componentFiles,
    path.join(DOCS_ROOT, 'src/catalog/react/hooks/data.gen.json'),
    path.join(DOCS_ROOT, 'src/catalog/react/utils/data.gen.json'),
    path.join(DOCS_ROOT, 'src/catalog/schema/components.gen.json'),
    path.join(DOCS_ROOT, 'src/catalog/schema/framework.gen.json'),
  ].filter((file) => fs.existsSync(file))
}

interface GenerateOptions {
  frameworks: readonly string[]
  check: boolean
  prune: boolean
  local: boolean
}

function parseArgs(args: readonly string[]): GenerateOptions | string {
  if (args.includes('--help') || args.includes('-h')) return 'help'
  const flags = new Set<string>()
  const positionals: string[] = []
  for (const arg of args) {
    if (arg.startsWith('-')) {
      if (arg !== '--check' && arg !== '--prune' && arg !== '--local') {
        throw new UsageError(`未知参数：${arg}`)
      }
      flags.add(arg)
    } else {
      positionals.push(arg)
    }
  }
  if (positionals.length === 1 && STANDALONE_STAGES.has(positionals[0] ?? '')) {
    if (flags.size > 0) throw new UsageError(`${positionals[0]} 不能与生成 flags 同时使用`)
    return positionals[0] ?? ''
  }

  const check = flags.has('--check')
  const prune = flags.has('--prune')
  const local = flags.has('--local')
  if (check && prune) throw new UsageError('--check 与 --prune 不能同时使用')
  if (local && (check || prune)) throw new UsageError('--local 不能与 --check / --prune 同时使用')

  const frameworks = positionals.length > 0 ? [...new Set(positionals)] : [...FRAMEWORKS]
  for (const framework of frameworks) {
    if (!FRAMEWORKS.includes(framework as (typeof FRAMEWORKS)[number])) {
      throw new UsageError(`未知框架：${framework}（可用：${FRAMEWORKS.join(', ')}）`)
    }
  }
  return { frameworks, check, prune, local }
}

async function generateDocs(options: GenerateOptions): Promise<void> {
  if (!options.frameworks.includes('react')) {
    throw new UsageError('当前仅配置了 react 框架的 TypeDoc 入口')
  }
  await runTypedoc(reactFramework, reactCatalog)
  const generatorArgs = ['exec', 'tsx', 'scripts/generate-docs-data.ts']
  if (options.check) generatorArgs.push('--check')
  if (options.prune) generatorArgs.push('--prune')
  run('pnpm', generatorArgs)
  if (!options.check) {
    run('pnpm', ['exec', 'biome', 'format', '--write', ...docFormatTargets()])
  }
  if (options.local) run('pnpm', ['exec', 'tsx', 'scripts/generate-timestamps.ts'])
}

function runStandalone(stage: string): void {
  if (stage === 'icons') {
    run('pnpm', ['exec', 'tsx', 'scripts/generate-icons.ts'])
    run('pnpm', ['-w', 'exec', 'biome', 'check', '--write', 'apps/docs/src/components/icons/icon-set.gen.ts'])
    return
  }
  if (stage === 'examples') {
    run('pnpm', ['exec', 'tsx', 'scripts/generate-examples.ts'])
    return
  }
  if (stage === 'timestamps') {
    run('pnpm', ['exec', 'tsx', 'scripts/generate-timestamps.ts'])
    return
  }
  throw new UsageError(`未知生成阶段：${stage}`)
}

async function main(): Promise<void> {
  try {
    const parsed = parseArgs(process.argv.slice(2))
    if (parsed === 'help') {
      printHelp()
      return
    }
    if (typeof parsed === 'string') {
      runStandalone(parsed)
      return
    }
    await generateDocs(parsed)
  } catch (error) {
    if (error instanceof UsageError) {
      console.error(`[gen] ${error.message}`)
      printHelp()
      process.exitCode = 2
      return
    }
    throw error
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error))
  process.exitCode = 1
})
