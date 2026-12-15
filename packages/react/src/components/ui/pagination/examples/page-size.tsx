import { Pagination, PaginationContext } from '@yaniverse/react/components'

import { PageItems } from './shared.tsx'

export default function Example() {
  return (
    <Pagination count={100} defaultPageSize={10}>
      <PaginationContext>
        {(api) => (
          <>
            <label>
              每页
              <select value={api.pageSize} onChange={(e) => api.setPageSize(Number(e.target.value))}>
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
              条
            </label>
            <div className="flex items-center gap-1">
              <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
              <PageItems />
              <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
            </div>
            <p>共 {api.totalPages} 页</p>
          </>
        )}
      </PaginationContext>
    </Pagination>
  )
}
