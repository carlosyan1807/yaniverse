/**
 * Starlight route middleware：锚点唯一性校验（构建期、每页）。
 *
 * Starlight 在渲染 route 前把 routeData（含全量 headings 与 ToC）放进
 * `locals.starlightRoute`，本中间件在其后运行——直接检查真实产物里的重复 slug，
 * 不自行预测 slug 规则（Sätteri / github-slugger 行为变化会直接反映到这里）。
 *
 * 为什么不在 Sätteri 插件里查重：插件阶段手写标题还没有 id，自己预测 slug 等于
 * 复刻 Sätteri 的内部实现，上游一变就是静默漂移；routeMiddleware 读的是渲染前的
 * 最终数据，`headings` 是 Sätteri 实际输出的全量标题（含 h1–h6）。
 */
import { defineMiddleware } from 'astro:middleware'

export const onRequest = defineMiddleware((context, next) => {
  const headings = context.locals.starlightRoute?.headings ?? []
  const owners = new Map<string, string[]>()
  for (const heading of headings) {
    const texts = owners.get(heading.slug) ?? []
    texts.push(heading.text)
    owners.set(heading.slug, texts)
  }

  const duplicates = [...owners].filter(([, texts]) => texts.length > 1)
  if (duplicates.length > 0) {
    const page = context.locals.starlightRoute?.entry.id ?? context.url.pathname
    const detail = duplicates.map(([slug, texts]) => `#${slug}（${texts.join(' / ')}）`).join('；')
    throw new Error(
      `[锚点冲突] ${page} 的标题 id 重复——${detail}。请修改手写标题的文字；part 标题 id 是对外契约，不自动改名。`,
    )
  }

  return next()
})
