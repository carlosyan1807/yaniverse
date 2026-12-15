import { badgeRecipe } from '@yaniverse/design/recipes'

import { getKeys } from '#/stories/utils.ts'

export const intentOptions = getKeys(badgeRecipe.variants.intent)
export const variantOptions = getKeys(badgeRecipe.variants.variant)

export function AnchorEl() {
  return <div className="size-10 rounded-md bg-ui" />
}
