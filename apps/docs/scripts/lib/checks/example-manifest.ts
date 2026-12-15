import { existsSync, readFileSync } from 'node:fs'

import { EXAMPLE_MANIFEST_PATH, renderExampleManifest } from '#/lib/examples/manifest.ts'

import type { DocsCheck } from './types.ts'

export const exampleManifestCheck = {
  name: 'example manifest',
  run() {
    if (!existsSync(EXAMPLE_MANIFEST_PATH)) {
      throw new Error('缺少示例清单：运行 pnpm --filter @yaniverse/docs gen:examples')
    }

    const actual = readFileSync(EXAMPLE_MANIFEST_PATH, 'utf8')
    if (actual !== renderExampleManifest()) {
      throw new Error('示例清单已过期：运行 pnpm --filter @yaniverse/docs gen:examples')
    }
  },
} satisfies DocsCheck
