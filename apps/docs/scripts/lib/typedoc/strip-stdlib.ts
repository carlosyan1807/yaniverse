/**
 * TypeDoc 插件：在写 JSON 之前摘掉继承自标准库的成员。
 *
 * 背景：`ComponentProps<typeof X>` 会把 React 的全部 DOM 属性展开进每个 part 的接口，
 * 产物 30MB 里约 95% 是这些行，而文档站一律不展示它们（判据见
 * scripts/lib/frameworks/react.ts 的 classifySource：只认 packages/react/src、
 * @ark-ui、@zag-js 三个来源）。
 *
 * 为什么只能在插件里做：typedoc 没有成员级的过滤开关——
 *   - `--excludeInherited` 不存在；
 *   - `externalPattern` + `excludeExternals` 会切断 `ComponentProps<typeof X>` 的整条继承链，
 *     连自有的 props 一起消失（select.Root 从 45 项掉到 3 项）。
 * 这些成员在 reflection 上的 `inheritedFrom.package` 已经归到 `@types/react`，
 * 所以只能在 Converter 结束后、序列化之前按包名摘除。
 *
 * 实测（8 个组件）：30MB → 5.3MB，摘掉 21108 个成员，生成的数据与未摘除时逐项一致。
 */

import type { Application } from 'typedoc'
import { Converter } from 'typedoc'

/** 标准库来源：React 的类型定义与 TypeScript 自带的 lib.dom / lib.es*。 */
const STDLIB_PACKAGES = /^(?:@types\/react|typescript)$/

export function stripStdlib(app: Application): void {
  app.converter.on(Converter.EVENT_END, (context) => {
    let removed = 0

    for (const module of context.project.children ?? []) {
      for (const reflection of module.children ?? []) {
        const members = reflection.children
        if (!members) continue

        const kept = members.filter((member) => {
          const pkg = member.inheritedFrom?.package
          const isStdlib = typeof pkg === 'string' && STDLIB_PACKAGES.test(pkg)
          if (isStdlib) removed += 1
          return !isStdlib
        })

        if (kept.length !== members.length) reflection.children = kept
      }
    }

    app.logger.info(`[strip-stdlib] 摘掉 ${removed} 个标准库成员`)
  })
}
