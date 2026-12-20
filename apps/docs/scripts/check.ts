import { exampleManifestCheck } from './lib/checks/example-manifest.ts'
import { createExampleTextsCheck } from './lib/checks/example-texts.ts'
import { i18nCheck } from './lib/checks/i18n.ts'
import { satteriVersionCheck } from './lib/checks/satteri-version.ts'
import type { Check } from './lib/checks/types.ts'
import { CheckUsageError } from './lib/checks/types.ts'
import { reactCatalog } from './lib/frameworks/react.ts'

/**
 * @yaniverse/docs 脚本检查主控。
 *
 * - 无参数：按顺序跑默认门禁集（gate !== false），任一失败继续跑完并 exit 1；
 * - `check.ts <id> [...该检查参数]`：只跑指定检查，参数原样透传；
 * - `--list` / `--help`：列出可用检查与用法。
 * 进度与错误写 stderr，stdout 留给检查输出（表格 / JSON / 诊断报告）。
 */
const checks: readonly Check[] = [
  satteriVersionCheck,
  i18nCheck,
  exampleManifestCheck,
  createExampleTextsCheck(reactCatalog),
] satisfies Check[]

const defaultChecks = checks.filter((check) => check.gate !== false)

function printHelp(): void {
  console.log(
    [
      '用法：',
      '  tsx scripts/check.ts                 跑默认门禁集',
      '  tsx scripts/check.ts <id> [args...]  只跑指定检查',
      '  tsx scripts/check.ts --list          列出检查 id 与说明',
    ].join('\n'),
  )
}

function printList(): void {
  console.log('可用检查：')
  for (const check of checks) {
    const marker = check.gate === false ? '（诊断，不含在默认门禁）' : '（默认门禁）'
    console.log(`  ${check.id.padEnd(20)} ${marker} ${check.description}`)
  }
}

async function runCheck(check: Check, args: readonly string[]): Promise<number> {
  process.stderr.write(`[check] ${check.id} ... `)
  try {
    await check.run(args)
    process.stderr.write('ok\n')
    return 0
  } catch (error) {
    process.stderr.write('failed\n')
    const message = error instanceof Error ? error.message : String(error)
    for (const line of message.split('\n')) process.stderr.write(`  ${line}\n`)
    return error instanceof CheckUsageError ? 2 : 1
  }
}

async function main(): Promise<void> {
  const args = process.argv.slice(2)
  if (args[0] === '--help' || args[0] === '-h') {
    printHelp()
    return
  }
  if (args[0] === '--list') {
    printList()
    return
  }

  if (args.length === 0) {
    let exitCode = 0
    for (const check of defaultChecks) {
      exitCode = Math.max(exitCode, await runCheck(check, []))
    }
    if (exitCode > 0) process.exitCode = exitCode
    return
  }

  const [id, ...checkArgs] = args
  if (id === undefined) return
  const check = checks.find((candidate) => candidate.id === id)
  if (!check) {
    console.error(`[check] 未知检查：${id}`)
    console.error(`可用 id：${checks.map((candidate) => candidate.id).join(', ')}`)
    process.exitCode = 2
    return
  }
  const exitCode = await runCheck(check, checkArgs)
  if (exitCode > 0) process.exitCode = exitCode
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error))
  process.exitCode = 1
})
