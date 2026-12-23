/**
 * 覆盖层（`overrides.<lang>.yaml`）的运行时校验与 schema 出口。
 *
 * 两个消费者：
 * - `scripts/generate-docs-data.ts`：gen 时先 `safeParse` 一遍，写错键就报错退出；
 *   再把 `toJSONSchema()` 落成 `schema/components.gen.json` / `schema/framework.gen.json`，供编辑器补全。
 * - 渲染件：合并前不再校验（gen 已把过关），直接走类型断言。
 *
 * zod 4 的 `toJSONSchema` 是内置能力，`.strict()` 会落成 `additionalProperties: false`——
 * 拼错键名在 VS Code 里直接标红，不依赖 YAML 扩展之外的任何工具。
 */
import { z } from 'astro/zod'

import type { ComponentOverrides, FrameworkOverrides } from './types.ts'

const PropPatch = z
  .object({
    type: z.string().optional(),
    optional: z.boolean().optional(),
    defaultValue: z.string().min(1).optional(),
    description: z.string().optional(),
    since: z.string().min(1).optional(),
    deprecated: z.string().min(1).optional(),
  })
  .strict()

const DataAttr = z
  .object({
    attr: z.string(),
    description: z.string(),
  })
  .strict()

const PartPatch = z
  .object({
    description: z.string().optional(),
    dataAttrs: z.array(DataAttr).optional(),
    props: z.record(z.string(), PropPatch).optional(),
  })
  .strict()

const VariantPatch = z
  .object({
    values: z.array(z.string()).optional(),
    defaultValue: z.string().min(1).optional(),
    description: z.string().optional(),
  })
  .strict()

/**
 * `exactOptionalPropertyTypes` 与 zod 4 的输出类型天生不兼容：`z.optional()` 的输出是
 * `T | undefined`，而契约写的是 `T?`（不含 `undefined`）。二者在 `strict` 下等价、
 * 在 `exactOptionalPropertyTypes` 下不等价，官方 issue 至今未收口，因此这里用断言桥接。
 * 运行时行为不受影响——校验仍由 `.strict()` + `safeParse` 保证。
 */
export const OverridesSchema = z
  .object({
    examples: z.record(z.string(), z.record(z.string(), z.string())).optional(),
    parts: z.record(z.string(), PartPatch).optional(),
    variants: z.record(z.string(), VariantPatch).optional(),
  })
  .strict() as unknown as z.ZodType<ComponentOverrides>

/** `schema/components.gen.json` 的内容形态（编辑器 `$schema` 指向它）。 */
export function buildJsonSchema(): Record<string, unknown> {
  return z.toJSONSchema(OverridesSchema, { io: 'output' }) as Record<string, unknown>
}

const FrameworkPropOverrideSchema = z
  .object({
    description: z.string(),
  })
  .strict()

/** 框架级共享 overrides：只允许文档文案，不允许覆盖类型/默认值等提取事实。 */
export const FrameworkOverridesSchema = z
  .object({
    componentProps: z.record(z.string(), FrameworkPropOverrideSchema).optional(),
  })
  .strict() as unknown as z.ZodType<FrameworkOverrides>

/** `schema/framework.gen.json` 的内容形态（编辑器 `$schema` 指向它）。 */
export function buildFrameworkJsonSchema(): Record<string, unknown> {
  return z.toJSONSchema(FrameworkOverridesSchema, { io: 'output' }) as Record<string, unknown>
}
