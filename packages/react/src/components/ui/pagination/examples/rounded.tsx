import type { PaginationProps } from '@yaniverse/react/components'
import { Pagination } from '@yaniverse/react/components'

import { PageItems, roundedOptions } from './shared.tsx'

export default function Example(props: PaginationProps) {
  return (
    <>
      {roundedOptions.map((rounded) => (
        <Pagination key={rounded} count={200} pageSize={5} defaultPage={10} {...props} rounded={rounded}>
          <Pagination.PrevTrigger>上一页</Pagination.PrevTrigger>
          <PageItems />
          <Pagination.NextTrigger>下一页</Pagination.NextTrigger>
        </Pagination>
      ))}
    </>
  )
}
