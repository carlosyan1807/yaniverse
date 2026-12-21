/**
 * Starlight route middleware：按页面 entry id 取预渲染 Markdown HTML 写入 locals。
 *
 * markdown collection 的 entry id 与文档页的 `route.entry.id` 相同，因此普通页面
 * 查不到就跳过；组件、hooks、utils、其他框架使用同一套页面 id 约定，不写路由分支。
 * 用 `getCollection` 过滤而不是 `getEntry` 探测，避免未命中页面的 missing entry 警告。
 */
import { getCollection } from 'astro:content'
import { defineMiddleware } from 'astro:middleware'

export const onRequest = defineMiddleware(async (context, next) => {
  const route = context.locals.starlightRoute
  if (route) {
    const [entry] = await getCollection('markdown', (candidate) => candidate.id === route.entry.id)
    if (entry) context.locals.renderedMarkdown = entry.data.html
  }

  return next()
})
