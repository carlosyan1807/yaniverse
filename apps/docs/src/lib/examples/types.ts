import type { AstroClientDirectives } from 'astro'

import type { exampleMeta } from './meta.gen.ts'

/** 示例 hydration 模式：从 Astro 的 client directive 派生；不包含 client:media。 */
export type ExampleMode = keyof Omit<AstroClientDirectives, 'client:media'> extends `client:${infer Name}`
  ? Name
  : never

/** 示例所属框架，由生成清单的顶层 key 派生。 */
export type ExampleFramework = keyof typeof exampleMeta

/** 示例名，按框架分组的 key 并集。 */
export type ExampleName = {
  [F in ExampleFramework]: keyof (typeof exampleMeta)[F]
}[ExampleFramework]
