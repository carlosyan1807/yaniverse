import { linkRecipe } from '@yaniverse/design/recipes'

import { getKeys } from '#/stories/utils.ts'

export const intentOptions = getKeys(linkRecipe.variants.intent)
export const underlineOptions = getKeys(linkRecipe.variants.underline)
export const decorationOptions = getKeys(linkRecipe.variants.decoration)
