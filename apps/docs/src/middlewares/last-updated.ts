/**
 * route middleware：用本地维护的 timestamps.gen.json 覆盖页面 lastUpdated。
 *
 * 为什么不在构建期查 git：CI/CF 的 clone 通常是浅历史，`git log -- <file>` 只能拿到
 * HEAD 的提交时间，所有页面会趋同；日期在本地全量历史下生成，构建只读清单。
 *
 * frontmatter 显式写了 lastUpdated 的页面不覆盖（Starlight 的优先级更高）。
 */
import { defineMiddleware } from 'astro:middleware'

import { pageUpdatedAt } from '#/lib/timestamps.ts'

export const onRequest = defineMiddleware((context, next) => {
  const route = context.locals.starlightRoute
  if (!route) return next()

  const explicit = route.entry.data.lastUpdated
  if (explicit instanceof Date || explicit === true) return next()

  const updatedAt = pageUpdatedAt(route.entry.id)
  if (updatedAt) route.lastUpdated = updatedAt

  return next()
})
