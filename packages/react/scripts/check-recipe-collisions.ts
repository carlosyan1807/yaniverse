/**
 * recipe 轴与 Ark 宿主 props 冲突检查（只读）。
 *
 * 与 gen-primitives 共用 `lib/recipe-collisions.ts` 的类型探测：从 design recipe 的 variantKeys
 * 与 Ark 声明宿主 props 自动算出同名键。`RECIPE_COLLISION_POLICY` 放行的键由 recipe 胜出
 * （生成器织入 omitKeys），其余冲突红灯退出，提醒改 recipe 轴名或评审后加入集中策略。
 *
 * 用法：tsx --conditions=yaniverse scripts/check-recipe-collisions.ts [--json] [--component a,b] [--part Input,NodeRenameInput]
 */
import { createRequire } from 'node:module'
import path from 'node:path'
import process from 'node:process'
import { pathToFileURL } from 'node:url'

import { componentFormOf } from './lib/component-form.ts'
import { detectRecipeCollisions, RECIPE_COLLISION_POLICY } from './lib/recipe-collisions.ts'
import { recipeNameOf } from './lib/recipe-name.ts'
import { fail, info, ok, warn } from './lib/report.ts'
import { REGISTRY } from './primitives-registry.ts'

interface CollisionRecord {
  component: string
  part: string
  key: string
  policy: 'recipe' | 'blocked'
}

const filters = parseFilters(process.argv.slice(2))
const ROOT = path.resolve(import.meta.dirname, '../../..')
const designUrl = pathToFileURL(path.join(ROOT, 'packages/design/src/recipes/index.ts')).href
const design = (await import(designUrl)) as Record<string, unknown>
const requireFromReact = createRequire(path.join(ROOT, 'packages/react/package.json'))
const arkPkgPath = requireFromReact.resolve('@ark-ui/react/package.json')
const arkDist = path.join(path.dirname(arkPkgPath), 'dist')

const collisions: CollisionRecord[] = []
let recipeFailures = 0
for (const comp of REGISTRY) {
  if (componentFormOf(comp.name) !== 'ark') continue
  if (filters.component && !filters.component.includes(comp.name)) continue
  const recipeName = recipeNameOf(comp.name)
  const recipe = design[recipeName] as { variantKeys?: readonly string[] } | undefined
  if (!recipe) {
    recipeFailures++
    fail(`check-recipe-collisions: ${comp.name} 的 recipe ${recipeName} 不存在`)
    continue
  }
  const report = detectRecipeCollisions(arkDist, comp.name, recipe.variantKeys ?? [])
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
const failures = blocked.length + recipeFailures

if (process.argv.includes('--json')) {
  console.log(
    JSON.stringify(
      { collisions, accepted, blocked, total: collisions.length, failures, policy: RECIPE_COLLISION_POLICY },
      null,
      2,
    ),
  )
} else if (collisions.length === 0 && recipeFailures === 0) {
  ok('check-recipe-collisions: 无冲突')
} else {
  if (collisions.length > 0) {
    info(`check-recipe-collisions: 共 ${collisions.length} 处冲突`)
    console.table(
      collisions.map((collision) => ({
        组件: collision.component,
        part: collision.part,
        键: collision.key,
        策略: collision.policy === 'recipe' ? '集中策略放行（recipe 胜出）' : '未放行（红灯）',
      })),
    )
  }
  if (accepted.length > 0) {
    info(
      `集中策略放行（recipe 胜出）：${accepted.length} 处（放行键：${Object.keys(RECIPE_COLLISION_POLICY).join(', ')}）`,
    )
  }
  if (blocked.length > 0) {
    warn(`未放行冲突：${blocked.length} 处；请改 recipe 轴名，或确认安全后加入 lib/recipe-collisions.ts 的集中策略`)
    for (const collision of blocked) console.log(`  ${collision.component}.${collision.part}: ${collision.key}`)
  }
}

process.exitCode = failures > 0 ? 1 : 0

function parseFilters(args: string[]): { component?: string[]; part?: string[] } {
  const result: { component?: string[]; part?: string[] } = {}
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i]
    if (arg === '--component' || arg === '--part') {
      const value = args[i + 1]
      if (!value || value.startsWith('--')) {
        fail(`check-recipe-collisions: ${arg} 需要逗号分隔的值`)
        process.exit(2)
      }
      const key = arg === '--component' ? 'component' : 'part'
      result[key] = value
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean)
      i += 1
    }
  }
  return result
}
