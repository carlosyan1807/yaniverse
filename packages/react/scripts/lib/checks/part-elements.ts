import fs from 'node:fs'
import path from 'node:path'

import { kebabCase, pascalCase } from '@yaniverse/toolkit'

import { REGISTRY } from '../../primitives-registry.ts'
import { classifyExports, detectArkPartElements, parseArkExports } from '../ark-dts.ts'
import { componentFormOf } from '../component-form.ts'
import { resolveComponentSurface } from '../component-surface.ts'
import type { ElementViolation } from '../part-elements.ts'
import { checkPartElements } from '../part-elements.ts'
import { ARK_DIST, loadDesignRecipes, recipeNameOf, requireFromArk, UI_DIR } from '../shared.ts'
import type { Check } from './types.ts'

/**
 * Ark 组件公共 part 元素契约校验 —— 从 primitives 生成中拆出的独立校验步骤。
 *
 * 检查公共 part 的 @element 事实：无独立 .tsx 的 part 由 Ark 声明自动探测，
 * 有独立 .tsx 的 part 元素注释只写在 .tsx（生成器重复登记即硬错）。
 * 本质是「primitives 行面 + 目录文件」的联合检查，因此独立于生成管线运行。
 */
export const partElementsCheck = {
  id: 'part-elements',
  description: '校验公共 part 的 @element 事实',
  async run() {
    const design = await loadDesignRecipes()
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
      const arkExports = parseArkExports(ARK_DIST, comp.name)
      const { keep, hasRootProvider } = classifyExports(comp, arkExports)
      const arkPartElements = detectArkPartElements(ARK_DIST, comp.name)
      const arkModule = requireFromArk(`@ark-ui/react/${comp.name}`) as Record<string, unknown>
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
      const dir = path.join(UI_DIR, comp.name)
      const files = fs.existsSync(dir) ? fs.readdirSync(dir) : []
      const tsxParts = new Set(
        surface.memberParts.filter((part) => files.includes(`${comp.name}-${kebabCase(part)}.tsx`)),
      )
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
      throw new Error(
        [
          `公共 part 元素校验未通过（${results.length} 项违规）`,
          ...results.map(
            ({ component, violation }) => `  ${component}/${violation.file}  [${violation.rule}]  ${violation.detail}`,
          ),
        ].join('\n'),
      )
    }
  },
} satisfies Check
