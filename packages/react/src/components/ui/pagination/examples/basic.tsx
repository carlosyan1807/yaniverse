import type { PaginationProps } from '@yaniverse/react/components'
import { Pagination } from '@yaniverse/react/components'

import { PageItems } from './shared.tsx'

export default function Example(props: PaginationProps) {
  return (
    <Pagination count={100} pageSize={10} defaultPage={1} {...props}>
      <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
      <PageItems />
      <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
    </Pagination>
  )
}
