import type { TabsProps } from '@yaniverse/react/components'
import { Tabs } from '@yaniverse/react/components'

// 固定宽度是给 `fit` 轴留观察面：`fill` 的 `list: w-full` 需要一个有确定宽度的父级，
// 否则它和 `content` 一样都收缩到内容宽，两个值看不出差别。
export default function Variants(props: TabsProps) {
  return (
    <Tabs defaultValue="tab-1" className="h-48 w-96" {...props}>
      <Tabs.List>
        <Tabs.Trigger value="tab-1">Tab 1</Tabs.Trigger>
        <Tabs.Trigger value="tab-2">Tab 2</Tabs.Trigger>
        <Tabs.Trigger value="tab-3">Tab 3</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="tab-1">Tab 1 Content.</Tabs.Content>
      <Tabs.Content value="tab-2">Tab 2 Content.</Tabs.Content>
      <Tabs.Content value="tab-3">Tab 3 Content.</Tabs.Content>
    </Tabs>
  )
}
