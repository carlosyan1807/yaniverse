import type { NavigationMenuProps } from '@yaniverse/react/components'
import { NavigationMenu } from '@yaniverse/react/components'

export default function Example(props: NavigationMenuProps) {
  return (
    // ViewportPositioner 必须待在 Root 内正常流里：zag 用 trigger−root 相对坐标
    // 定位面板，teleport 到 body 会打破参照系（面板飞到屏幕边缘）。
    <NavigationMenu viewportPositioner={{}} {...props}>
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger>产品</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#">概览</NavigationMenu.Link>
            <NavigationMenu.Link href="#">定价</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu>
  )
}
