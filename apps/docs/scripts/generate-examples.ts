import { writeExampleManifest } from '#/lib/examples/manifest.ts'

const changed = writeExampleManifest()
console.info(changed ? '[examples] 已更新示例清单' : '[examples] 示例清单无变化')
