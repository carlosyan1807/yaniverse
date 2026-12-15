import { comboboxRecipe } from '@yaniverse/design/recipes'

import { getKeys } from '#/stories/utils.ts'

export const sizeOptions = getKeys(comboboxRecipe.variants.size)
export const roundedOptions = getKeys(comboboxRecipe.variants.rounded)
export const variantOptions = getKeys(comboboxRecipe.variants.variant)

export interface Item {
  label: string
  value: string
  disabled?: boolean
}

/** 禁用项数据（ark 范式：`disabled` 写进选项数据）。 */
export const disabledItems = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
  { label: '葡萄', value: 'grape', disabled: true },
] as const satisfies Item[]

export const fruitItems = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
  { label: '葡萄', value: 'grape' },
] as const satisfies Item[]

export const labelOf = (items: Item[], v: string) => items.find((item) => item.value === v)?.label ?? v

export const citrusItems: Item[] = [
  { label: '橙子', value: 'orange' },
  { label: '柠檬', value: 'lemon' },
]
export const berryItems: Item[] = [
  { label: '草莓', value: 'strawberry' },
  { label: '蓝莓', value: 'blueberry' },
]
