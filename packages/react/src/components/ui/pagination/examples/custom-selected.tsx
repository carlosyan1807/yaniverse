// biome-ignore-all lint/suspicious/noArrayIndexKey: 位置索引即 ellipsis 的稳定标识
import type { PaginationProps } from '@yaniverse/react/components'
import { Pagination, PaginationContext } from '@yaniverse/react/components'

export default function Example(props: PaginationProps) {
  return (
    <Pagination count={100} pageSize={10} defaultPage={1} {...props}>
      <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
      <PaginationContext>
        {(api) =>
          api.pages.map((page, index) =>
            page.type === 'page' ? (
              <Pagination.Item key={page.value} {...page} className="data-selected:font-bold data-selected:outline-2">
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
      <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
    </Pagination>
  )
}
