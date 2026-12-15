import type { TabsProps } from '@yaniverse/react/components'
import { Tabs } from '@yaniverse/react/components'

export default function Example(props: TabsProps) {
  return (
    <Tabs defaultValue="tab1" {...props}>
      <Tabs.List>
        <Tabs.Trigger value="tab1">Tab One</Tabs.Trigger>
        <Tabs.Trigger value="tab2" disabled>
          Tab Two
        </Tabs.Trigger>
        <Tabs.Trigger value="tab3">Tab Three</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="tab1">First panel content</Tabs.Content>
      <Tabs.Content value="tab2">Second panel content</Tabs.Content>
      <Tabs.Content value="tab3">Third panel content</Tabs.Content>
    </Tabs>
  )
}
