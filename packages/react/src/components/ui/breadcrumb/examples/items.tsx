import { Breadcrumb } from '@yaniverse/react/components'

export default function Example() {
  return (
    <Breadcrumb
      items={[
        <a key="home" href="/">
          首页
        </a>,
        <a key="category" href="/category">
          分类
        </a>,
        '当前页面',
      ]}
    />
  )
}
