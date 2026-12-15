/**
 * 示例源码表：直接扫 docs catalog 的 examples 目录，避免第二份清单。
 *
 * MDX 加载器（`example-loader.ts`）保留 name；`Example.astro` 从这里取 Code 面板文本。
 * 示例归 docs 后，源码资产和 `ExampleName` 清单都在这个包里。
 */
import { entries, fromEntries } from '@yaniverse/toolkit/object'

import { EXAMPLE_EXTENSION, EXAMPLE_NAME_SEPARATOR, EXAMPLES_DIR } from './constants.ts'
import { exampleMeta } from './meta.gen.ts'
import type { ExampleFramework, ExampleName } from './types.ts'

const rawExamples = import.meta.glob('../../catalog/react/components/*/examples/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
})

function isExampleNameForFramework<F extends ExampleFramework>(
  value: string,
  framework: F,
): value is keyof (typeof exampleMeta)[F] & string {
  return Object.hasOwn(exampleMeta[framework], value)
}

function isExampleFramework(value: string): value is ExampleFramework {
  return Object.hasOwn(exampleMeta, value)
}

const exampleNameFromPath = (path: string): ExampleName => {
  const parts = path.split('/')
  const examplesIndex = parts.lastIndexOf(EXAMPLES_DIR)
  if (examplesIndex === -1) {
    throw new Error(`[examples] 无法从路径推导示例名：${path}`)
  }

  const framework = parts[examplesIndex - 3]
  if (!framework || !isExampleFramework(framework)) {
    throw new Error(`[examples] 无法推导或未注册的框架 "${framework ?? ''}"（路径：${path}）`)
  }

  const component = parts[examplesIndex - 1]
  const file = parts[examplesIndex + 1]
  if (!component || !file?.endsWith(EXAMPLE_EXTENSION)) {
    throw new Error(`[examples] 无法从路径推导示例名：${path}`)
  }
  const name = `${component}${EXAMPLE_NAME_SEPARATOR}${file.slice(0, -EXAMPLE_EXTENSION.length)}`
  if (!isExampleNameForFramework(name, framework)) {
    throw new Error(`[examples] 示例 "${name}" 未在 "${framework}" 框架下注册（路径：${path}）`)
  }

  return name
}

const sources = fromEntries(
  entries(rawExamples)
    .filter(([, source]) => source.trim().length > 0)
    .map(([path, source]) => [exampleNameFromPath(path), source] as const),
)

for (const [framework, examples] of Object.entries(exampleMeta)) {
  for (const name of Object.keys(examples)) {
    if (!Object.hasOwn(sources, name)) {
      throw new Error(`[examples] 示例 "${name}" 未找到对应源码（framework: ${framework}）`)
    }
  }
}

export const exampleSources: Readonly<Record<ExampleName, string>> = Object.freeze(sources)
