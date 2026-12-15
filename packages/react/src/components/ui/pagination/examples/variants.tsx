import type { PaginationProps } from '@yaniverse/react/components'
import { Pagination } from '@yaniverse/react/components'

import { PageItems, variantOptions } from './shared.tsx'

export default function Example(props: PaginationProps) {
  return (
    <>
      {variantOptions.map((variant) => (
        <Pagination key={variant} count={200} pageSize={5} defaultPage={10} {...props} variant={variant}>
          <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
          <PageItems />
          <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
        </Pagination>
      ))}
    </>
  )
}
