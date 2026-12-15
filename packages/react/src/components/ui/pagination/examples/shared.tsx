// biome-ignore-all lint/suspicious/noArrayIndexKey: 位置索引即 ellipsis 的稳定标识
import { paginationRecipe } from '@yaniverse/design/recipes'
import { Pagination, PaginationContext } from '@yaniverse/react/components'

import { getKeys } from '#/stories/utils.ts'

export const variantOptions = getKeys(paginationRecipe.variants.variant)
export const sizeOptions = getKeys(paginationRecipe.variants.size)
export const roundedOptions = getKeys(paginationRecipe.variants.rounded)

export function PageItems() {
  return (
    <PaginationContext>
      {(api) =>
        api.pages.map((page, index) =>
          page.type === 'page' ? (
            <Pagination.Item key={page.value} {...page}>
              {page.value}
            </Pagination.Item>
          ) : (
            <Pagination.Ellipsis key={`ellipsis-${index}`} index={index}>
              …
            </Pagination.Ellipsis>
          ),
        )
      }
    </PaginationContext>
  )
}
