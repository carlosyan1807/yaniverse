/**
 * Ark 组件公共 part 元素契约校验 —— 从 primitives 生成中拆出的独立校验步骤。
 *
 * 检查公共 part 的 @element 事实：无独立 .tsx 的 part 由 Ark 声明自动探测，
 * 有独立 .tsx 的 part 元素注释只写在 .tsx（注册表重复登记即硬错）。
 * 本质是「primitives 行面 + 目录文件」的联合检查，因此独立于生成管线运行。
 *
 * 用法：tsx --conditions=yaniverse scripts/check-part-elements.ts
 */
import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

import { kebabCase, pascalCase } from '@yaniverse/toolkit'

import { classifyExports, detectArkPartElements, parseArkExports } from './lib/ark-dts.ts'
import { componentFormOf } from './lib/component-form.ts'
import { resolveComponentSurface } from './lib/component-surface.ts'
import type { ElementViolation } from './lib/part-elements.ts'
import { checkPartElements } from './lib/part-elements.ts'
import { recipeNameOf } from './lib/recipe-name.ts'
import { fail, ok } from './lib/report.ts'
import { REGISTRY } from './primitives-registry.ts'

const ROOT = path.resolve(import.meta.dirname, '../../..')
const requireFromReact = createRequire(path.join(ROOT, 'packages/react/package.json'))
const arkPkgPath = requireFromReact.resolve('@ark-ui/react/package.json')
const arkDist = path.join(path.dirname(arkPkgPath), 'dist')
const arkRequire = createRequire(arkPkgPath)
const designUrl = pathToFileURL(path.join(ROOT, 'packages/design/src/recipes/index.ts')).href
const design = (await import(designUrl)) as Record<string, unknown>

const targets = REGISTRY.filter((comp) => componentFormOf(comp.name) === 'ark')
const results: Array<{ component: string; violation: ElementViolation }> = []

for (const comp of targets) {
  const recipeName = recipeNameOf(comp.name)
  const recipeValue = design[recipeName]
  if (typeof recipeValue !== 'function') {
    results.push({
      component: comp.name,
      violation: {
        file: comp.name,
        rule: 'recipe',
        detail: `recipe ${recipeName} 在 design 桶中不存在`,
      },
    })
    continue
  }
  const recipe = recipeValue as { slots?: Record<string, unknown> }
  const arkExports = parseArkExports(arkDist, comp.name)
  const { keep, hasRootProvider } = classifyExports(comp, arkExports)
  const arkPartElements = detectArkPartElements(arkDist, comp.name)
  const arkModule = arkRequire(`@ark-ui/react/${comp.name}`) as Record<string, unknown>
  const arkNamespace = arkModule[pascalCase(comp.name)] as Record<string, unknown> | undefined
  if (!arkNamespace) {
    results.push({
      component: comp.name,
      violation: {
        file: comp.name,
        rule: 'element',
        detail: `Ark 命名空间 ${pascalCase(comp.name)} 不存在`,
      },
    })
    continue
  }
  const surface = resolveComponentSurface({ comp, recipe, arkNamespace, keep, hasRootProvider })
  const dir = path.join(ROOT, 'packages/react/src/components/ui', comp.name)
  const files = fs.existsSync(dir) ? fs.readdirSync(dir) : []
  const tsxParts = new Set(surface.memberParts.filter((part) => files.includes(`${comp.name}-${kebabCase(part)}.tsx`)))
  const elements = new Map<string, string>()
  for (const part of new Set([...surface.memberParts, ...surface.providerExtraParts])) {
    const element = arkPartElements.get(pascalCase(part))
    if (element !== undefined) elements.set(part, element)
  }
  const violations = checkPartElements({
    component: comp,
    dir,
    memberParts: surface.memberParts,
    extraParts: surface.providerExtraParts,
    tsxParts,
    elements,
  })
  results.push(...violations.map((violation) => ({ component: comp.name, violation })))
}

if (results.length > 0) {
  fail(`公共 part 元素校验未通过（${String(results.length)} 项违规）`)
  for (const { component, violation } of results) {
    console.error(`  ${component}/${violation.file}  [${violation.rule}]  ${violation.detail}`)
  }
  process.exit(1)
}

ok(`公共 part 元素校验通过（${String(targets.length)} 个 ark 组件）`)
