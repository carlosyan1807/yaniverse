import { Menu } from '@yaniverse/react/components'

export default function Example() {
  return (
    <Menu>
      <Menu.Trigger>打开菜单</Menu.Trigger>
      <Menu.Content asChild>
        <div className="flex w-56 flex-col gap-1 rounded-md border border-edge bg-surface p-1">
          <Menu.Item value="a">菜单项一</Menu.Item>
          <Menu.Item value="b">菜单项二</Menu.Item>
          {/* asChild = 宿主整件替换：内置箭头不渲染，需要就自己放——
              位置由机器给（绝对定位），放哪都行；等价于不传 asChild 时的默认形态 */}
          <Menu.Arrow>
            <Menu.ArrowTip />
          </Menu.Arrow>
        </div>
      </Menu.Content>
    </Menu>
  )
}
