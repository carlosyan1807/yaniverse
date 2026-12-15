import { isPlainObject } from '@yaniverse/toolkit'

export function getKeys<T extends Record<string, unknown>>(recipe: T) {
  if (!isPlainObject(recipe)) return []

  return Object.keys(recipe) as (keyof T)[]
}

type RecipeLike = {
  variantKeys: readonly string[]
  variants: Record<string, Record<string, unknown>>
  defaultVariants: Record<string, unknown>
}

/** 从 recipe 的 variantKeys / variants 生成 Controls 面板的轴控件，按 `recipe` 分类聚合。 */
export function getRecipeArgTypes(recipe: RecipeLike) {
  return Object.fromEntries(
    recipe.variantKeys.map((axis) => [
      axis,
      {
        control: 'select' as const,
        options: Object.keys(recipe.variants[axis] ?? {}),
        table: { category: 'recipe', defaultValue: { summary: recipe.defaultVariants[axis] } },
      },
    ]),
  )
}

/** 从 recipe 变体轴对象取可选值列表（getKeys 的语义别名，新代码统一用这个名字）。 */
export const getVariantOptions = getKeys
