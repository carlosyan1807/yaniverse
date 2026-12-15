import { useState } from 'react'

import type { NavigationMenuProps } from '@yaniverse/react/components'
import { NavigationMenu } from '@yaniverse/react/components'

export default function Example(props: NavigationMenuProps) {
  const [value, setValue] = useState('products')
  return (
    <>
      <NavigationMenu {...props} value={value} onValueChange={(details) => setValue(details.value)}>
        <NavigationMenu.List>
          <NavigationMenu.Item value="products">
            <NavigationMenu.Trigger>产品</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Link href="#">概览</NavigationMenu.Link>
              <NavigationMenu.Link href="#">定价</NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
          <NavigationMenu.Item value="docs">
            <NavigationMenu.Trigger>文档</NavigationMenu.Trigger>
            <NavigationMenu.Content>
              <NavigationMenu.Link href="#">指南</NavigationMenu.Link>
              <NavigationMenu.Link href="#">接口</NavigationMenu.Link>
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu>
      <output className="text-sm text-ink-dim">当前值：{value || '无'}</output>
    </>
  )
}
