import { useState } from 'react'

import { Pagination } from '@yaniverse/react/components'

import { PageItems } from './shared.tsx'

export default function Example() {
  const [page, setPage] = useState(3)

  return (
    <>
      <p>第 {page} 页</p>
      <Pagination count={100} pageSize={10} page={page} onPageChange={(details) => setPage(details.page)}>
        <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
        <PageItems />
        <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
      </Pagination>
    </>
  )
}
