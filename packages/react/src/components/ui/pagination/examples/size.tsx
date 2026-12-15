import type { PaginationProps } from '@yaniverse/react/components'
import { Pagination } from '@yaniverse/react/components'

import { PageItems, sizeOptions } from './shared.tsx'

export default function Example(props: PaginationProps) {
  return (
    <>
      {sizeOptions.map((size) => (
        <Pagination key={size} count={200} pageSize={5} defaultPage={10} {...props} size={size}>
          <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
          <PageItems />
          <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
        </Pagination>
      ))}
    </>
  )
}
