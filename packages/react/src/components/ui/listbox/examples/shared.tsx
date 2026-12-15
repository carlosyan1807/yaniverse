import { listboxRecipe } from '@yaniverse/design/recipes'
import { createListCollection } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

export interface Item {
  label: string
  value: string
  disabled?: boolean
}

export const sizeOptions = getKeys(listboxRecipe.variants.size)
export const roundedOptions = getKeys(listboxRecipe.variants.rounded)
export const variantOptions = getKeys(listboxRecipe.variants.variant)

export const collection = createListCollection<Item>({
  items: [
    { label: '苹果', value: 'apple' },
    { label: '香蕉', value: 'banana' },
    { label: '橙子', value: 'orange' },
    { label: '葡萄', value: 'grape' },
  ],
})

/** 禁用项数据（ark 范式：`disabled` 写进选项数据，`getItemDisabled` 认）。 */
export const disabledItems = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
  { label: '葡萄', value: 'grape', disabled: true },
]
export const disabledCollection = createListCollection({ items: disabledItems })

export const citrusItems = [
  { label: '橙子', value: 'orange' },
  { label: '柠檬', value: 'lemon' },
]
export const berryItems = [
  { label: '草莓', value: 'strawberry' },
  { label: '蓝莓', value: 'blueberry' },
]
export const groupedCollection = createListCollection({ items: [...citrusItems, ...berryItems] })
