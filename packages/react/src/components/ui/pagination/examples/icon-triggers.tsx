import type { PaginationProps } from '@yaniverse/react/components'
import {
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  Pagination,
} from '@yaniverse/react/components'

import { PageItems } from './shared.tsx'

export default function Example(props: PaginationProps) {
  return (
    <Pagination count={100} pageSize={10} defaultPage={1} {...props}>
      <Pagination.FirstTrigger aria-label="首页">
        <IconChevronsLeft />
      </Pagination.FirstTrigger>
      <Pagination.PrevTrigger aria-label="上一页">
        <IconChevronLeft />
      </Pagination.PrevTrigger>
      <PageItems />
      <Pagination.NextTrigger aria-label="下一页">
        <IconChevronRight />
      </Pagination.NextTrigger>
      <Pagination.LastTrigger aria-label="末页">
        <IconChevronsRight />
      </Pagination.LastTrigger>
    </Pagination>
  )
}
