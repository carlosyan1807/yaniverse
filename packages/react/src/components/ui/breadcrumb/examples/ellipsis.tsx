import { Breadcrumb, Menu } from '@yaniverse/react/components'

export default function Example() {
  return (
    <Breadcrumb>
      <Breadcrumb.Item>
        <a href="/">文档</a>
      </Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item>
        <a href="/components">组件</a>
      </Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item>
        <Menu>
          <Menu.Trigger asChild>
            <Breadcrumb.Ellipsis />
          </Menu.Trigger>
          <Menu.Content>
            <Menu.Item value="props">属性</Menu.Item>
            <Menu.Item value="customization">定制</Menu.Item>
          </Menu.Content>
        </Menu>
      </Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item current>当前页</Breadcrumb.Item>
    </Breadcrumb>
  )
}
