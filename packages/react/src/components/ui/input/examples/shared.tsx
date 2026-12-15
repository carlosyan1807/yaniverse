import { inputRecipe } from '@yaniverse/design/recipes'

import { getKeys } from '#/stories/utils.ts'

export const variantOptions = getKeys(inputRecipe.variants.variant)
export const roundedOptions = getKeys(inputRecipe.variants.rounded)
export const sizeOptions = getKeys(inputRecipe.variants.size)
