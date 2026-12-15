import { sep } from 'node:path'

import { EXAMPLE_EXTENSION, EXAMPLES_DIR } from '#/lib/examples/constants.ts'
import { writeExampleManifest } from '#/lib/examples/manifest.ts'
import { EXAMPLE_ROOTS } from '#/lib/examples/scan.ts'

import type { VitePlugin } from './types.ts'

const roots = EXAMPLE_ROOTS.map((root) => root.directory)

interface Watcher {
  add(paths: string | readonly string[]): void
  on(event: 'all', listener: (event: string, path: string) => void): void
}

interface DevServer {
  watcher: Watcher
}

const isExampleFile = (file: string): boolean =>
  file.endsWith(EXAMPLE_EXTENSION) &&
  file.includes(`${sep}${EXAMPLES_DIR}${sep}`) &&
  roots.some((root) => file.startsWith(`${root}${sep}`))

/**
 * 生成 `ExampleName` 的构建期清单（同时给 IDE/tsc 与运行时元数据用）。
 *
 * 生成物要能被 `tsc`/`astro check` 看到，不能只依赖 dev server 的写盘：
 * `gen:examples` 显式生成，`check:docs` 校验是否过期。
 */
export function exampleManifest() {
  return {
    name: 'yaniverse-example-manifest',
    buildStart() {
      writeExampleManifest()
    },
    configureServer(server: DevServer) {
      writeExampleManifest()
      server.watcher.add(roots)

      let timer: ReturnType<typeof setTimeout> | undefined
      const refresh = () => {
        clearTimeout(timer)
        timer = setTimeout(() => {
          writeExampleManifest()
        }, 50)
      }

      server.watcher.on('all', (event, file) => {
        if (!['add', 'change', 'unlink', 'addDir', 'unlinkDir'].includes(event)) return
        if (isExampleFile(file)) refresh()
      })
    },
  } satisfies VitePlugin
}
