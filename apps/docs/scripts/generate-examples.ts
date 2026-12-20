import { writeExampleManifest } from '#/lib/examples/manifest.ts'

function main(): void {
  const changed = writeExampleManifest()
  console.info(changed ? '[examples] 已更新示例清单' : '[examples] 示例清单无变化')
}

try {
  main()
} catch (error: unknown) {
  console.error(error instanceof Error ? error.message : String(error))
  process.exitCode = 1
}
