import type { BreadcrumbProps } from '@yaniverse/react/components'
import { Breadcrumb } from '@yaniverse/react/components'

export default function Example(props: BreadcrumbProps) {
  return (
    <Breadcrumb {...props} translations={{ rootLabel: '导航路径', ellipsisLabel: '更多' }}>
      <Breadcrumb.Item>首页</Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item>
        <Breadcrumb.Ellipsis />
      </Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item current>当前页面</Breadcrumb.Item>
    </Breadcrumb>
  )
}
