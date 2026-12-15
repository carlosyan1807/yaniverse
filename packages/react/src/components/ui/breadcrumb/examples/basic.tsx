import type { BreadcrumbProps } from '@yaniverse/react/components'
import { Breadcrumb } from '@yaniverse/react/components'

export default function Example(props: BreadcrumbProps) {
  return (
    <Breadcrumb {...props}>
      <Breadcrumb.Item>首页</Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item>分类</Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item current>当前页面</Breadcrumb.Item>
    </Breadcrumb>
  )
}
