import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import type { Check } from './types.ts'

/**
 * 校验 @astrojs/markdown-satteri 在 lockfile 中只有一个版本。
 *
 * 背景：docs 直接依赖它（devDep 锁版本）来配置 Sätteri 处理器，astro / starlight
 * 也依赖它。升级 astro/starlight 而不同步 docs 的 devDep 时，pnpm 可能解析出两个
 * 版本——两个处理器实例会让 markdown 行为（slug / features）不一致，且类型检查
 * 不会报错（我们用的仍是旧类型）。
 */
export const satteriVersionCheck = {
  id: 'satteri-version',
  description: '校验 @astrojs/markdown-satteri 在 lockfile 中只有一个版本',
  run() {
    // 本文件在 apps/docs/scripts/lib/checks/ 下，往上五级是仓库根。
    const lockfile = resolve(import.meta.dirname, '../../../../../pnpm-lock.yaml')
    const versions: string[] = [
      ...new Set(
        [...readFileSync(lockfile, 'utf-8').matchAll(/@astrojs\/markdown-satteri@([0-9]+\.[0-9]+\.[0-9]+)/g)].map(
          (match) => match[1] as string,
        ),
      ),
    ]

    if (versions.length > 1) {
      throw new Error(
        `lockfile 中出现多个 @astrojs/markdown-satteri 版本：${versions.join(', ')}\n` +
          '生成的数据/渲染行为可能不一致；请把 docs devDep 与 astro/starlight 依赖的版本锁步。',
      )
    }
  },
} satisfies Check
