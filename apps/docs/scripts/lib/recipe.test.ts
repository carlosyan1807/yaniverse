import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'

import { extractAxisDescriptions, extractVariants, formatStringLiteral } from './recipe.ts'

test('extractVariants formats literal defaults and rejects non-literal values', () => {
  assert.equal(formatStringLiteral("a'b\\c\n"), "'a\\'b\\\\c\\n'")
  const variants = extractVariants({
    variants: { intent: { primary: {}, secondary: {} }, size: { sm: {}, md: {} } },
    defaultVariants: { intent: "a'b", size: 2 },
  })
  assert.deepEqual(
    variants.map((axis) => [axis.axis, axis.values, axis.defaultValue]),
    [
      ['intent', ['primary', 'secondary'], "'a\\'b'"],
      ['size', ['sm', 'md'], '2'],
    ],
  )
  assert.equal(extractVariants({}).length, 0)
  assert.equal(
    extractVariants({ variants: { size: { sm: {} } }, defaultVariants: { size: true } })[0]?.defaultValue,
    'true',
  )
  assert.throws(
    () => extractVariants({ variants: { size: { sm: {} } }, defaultVariants: { size: {} } }),
    /默认值不是字面量/,
  )
})

test('extractAxisDescriptions inherits extend base and lets own variants win', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'yaniverse-docs-recipe-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const file = path.join(dir, 'alpha.ts')
  fs.writeFileSync(
    file,
    `
const baseRecipe = tv({
  variants: {
    /** 基座意图 */
    intent: { primary: {}, secondary: {} },
    /** 基座尺寸 */
    size: { sm: {}, md: {} },
  },
})
export const alphaRecipe = tv({
  extend: baseRecipe,
  variants: {
    /** 覆盖尺寸 */
    size: { lg: {} },
    /** 自身变体 */
    tone: { a: {} },
  },
})
`,
  )
  assert.deepEqual(extractAxisDescriptions(file, 'alphaRecipe'), {
    intent: '基座意图',
    size: '覆盖尺寸',
    tone: '自身变体',
  })
  assert.deepEqual(extractAxisDescriptions(file, 'missingRecipe'), {})
})
