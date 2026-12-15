import { switchRecipe } from '@yaniverse/design/recipes'

import { getKeys } from '#/stories/utils.ts'

export const intentOptions = getKeys(switchRecipe.variants.intent)
export const sizeOptions = getKeys(switchRecipe.variants.size)
