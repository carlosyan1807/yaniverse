import { exampleManifestCheck } from './lib/checks/example-manifest.ts'
import { createExampleTextsCheck } from './lib/checks/example-texts.ts'
import { i18nCheck } from './lib/checks/i18n.ts'
import { satteriVersionCheck } from './lib/checks/satteri-version.ts'
import type { DocsCheck } from './lib/checks/types.ts'
import { reactCatalog } from './lib/frameworks/react.ts'

/**
 * 文档站构建前检查的统一入口：新增检查时在 `checks` 里登记一项即可。
 *
 * `build` 与 CI 都走这里，避免在 CI 里再复制一份 step——后者会漏掉 build 时才暴露的
 * 问题，也会让检查顺序分叉。
 */
const checks = [
  satteriVersionCheck,
  i18nCheck,
  exampleManifestCheck,
  createExampleTextsCheck(reactCatalog),
] satisfies DocsCheck[]

async function main(): Promise<void> {
  let failed = false
  for (const check of checks) {
    process.stdout.write(`[check-docs] ${check.name} ... `)
    try {
      await Promise.resolve(check.run())
      console.log('ok')
    } catch (error) {
      console.log('failed')
      failed = true
      const message = error instanceof Error ? error.message : String(error)
      console.error(
        message
          .split('\n')
          .map((line) => `  ${line}`)
          .join('\n'),
      )
    }
  }

  if (failed) process.exitCode = 1
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error))
  process.exitCode = 1
})
