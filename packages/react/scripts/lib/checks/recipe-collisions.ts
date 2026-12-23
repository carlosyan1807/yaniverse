import { REGISTRY } from '../../primitives-registry.ts'
import { componentFormOf } from '../component-form.ts'
import { detectRecipeCollisions, RECIPE_COLLISION_POLICY } from '../recipe-collisions.ts'
import { ARK_DIST, info, loadDesignRecipes, recipeNameOf } from '../shared.ts'
import type { Check } from './types.ts'
import { CheckUsageError } from './types.ts'

interface CollisionRecord {
  component: string
  part: string
  key: string
  policy: 'recipe' | 'blocked'
}

interface Filters {
  json: boolean
  component?: string[]
  part?: string[]
}

function parseArgs(args: readonly string[]): Filters {
  const result: Filters = { json: false }
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i]
    if (arg === '--json') {
      result.json = true
      continue
    }
    if (arg === '--component' || arg === '--part') {
      const value = args[i + 1]
      if (value === undefined || value.startsWith('--')) {
        throw new CheckUsageError(`recipe-collisions: ${arg} 需要逗号分隔的值`)
      }
      const values = value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
      if (values.length === 0) throw new CheckUsageError(`recipe-collisions: ${arg} 需要至少一个值`)
      result[arg === '--component' ? 'component' : 'part'] = values
      i += 1
      continue
    }
    throw new CheckUsageError(`recipe-collisions: 未知参数 ${arg}`)
  }
  return result
}

/**
 * recipe 轴与 Ark 宿主 props 冲突检查（只读）。
 *
 * 与 gen-primitives 共用 `lib/recipe-collisions.ts` 的类型探测：从 design recipe 的 variantKeys
 * 与 Ark 声明宿主 props 自动算出同名键。`RECIPE_COLLISION_POLICY` 放行的键由 recipe 胜出
 * （生成器织入 omitKeys），其余冲突失败退出，提醒改 recipe 轴名或评审后加入集中策略。
 */
export const recipeCollisionsCheck = {
  id: 'recipe-collisions',
  description: '校验 recipe 轴与 Ark 宿主 props 冲突',
  async run(args: readonly string[]) {
    const filters = parseArgs(args)
    const design = await loadDesignRecipes()
    const collisions: CollisionRecord[] = []
    const recipeErrors: string[] = []

    for (const comp of REGISTRY) {
      if (componentFormOf(comp.name) !== 'ark') continue
      if (filters.component && !filters.component.includes(comp.name)) continue
      const recipeName = recipeNameOf(comp.name)
      const recipe = design[recipeName] as { variantKeys?: readonly string[] } | undefined
      if (!recipe) {
        recipeErrors.push(`${comp.name} 的 recipe ${recipeName} 不存在`)
        continue
      }
      const report = detectRecipeCollisions(ARK_DIST, comp.name, recipe.variantKeys ?? [])
      for (const collision of report.allowed) {
        for (const key of collision.keys) {
          if (filters.part && !filters.part.includes(collision.part)) continue
          collisions.push({ component: comp.name, part: collision.part, key, policy: 'recipe' })
        }
      }
      for (const collision of report.blocked) {
        for (const key of collision.keys) {
          if (filters.part && !filters.part.includes(collision.part)) continue
          collisions.push({ component: comp.name, part: collision.part, key, policy: 'blocked' })
        }
      }
    }

    collisions.sort(
      (a, b) => a.component.localeCompare(b.component) || a.part.localeCompare(b.part) || a.key.localeCompare(b.key),
    )
    const accepted = collisions.filter((collision) => collision.policy === 'recipe')
    const blocked = collisions.filter((collision) => collision.policy === 'blocked')
    const failures = blocked.length + recipeErrors.length

    if (filters.json) {
      console.log(
        JSON.stringify(
          { collisions, accepted, blocked, total: collisions.length, failures, policy: RECIPE_COLLISION_POLICY },
          null,
          2,
        ),
      )
    } else if (collisions.length > 0) {
      info(`recipe-collisions: 共 ${collisions.length} 处冲突`)
      console.table(
        collisions.map((collision) => ({
          组件: collision.component,
          part: collision.part,
          键: collision.key,
          策略: collision.policy === 'recipe' ? '集中策略放行（recipe 胜出）' : '未放行（红灯）',
        })),
      )
      if (accepted.length > 0) {
        info(
          `集中策略放行（recipe 胜出）：${accepted.length} 处（放行键：${Object.keys(RECIPE_COLLISION_POLICY).join(', ')}）`,
        )
      }
    }

    const errorLines = [
      ...recipeErrors,
      ...(blocked.length > 0
        ? [
            `未放行冲突：${blocked.length} 处；请改 recipe 轴名，或确认安全后加入 lib/recipe-collisions.ts 的集中策略`,
            ...blocked.map((collision) => `  ${collision.component}.${collision.part}: ${collision.key}`),
          ]
        : []),
    ]
    if (errorLines.length > 0) throw new Error(errorLines.join('\n'))
  },
} satisfies Check
