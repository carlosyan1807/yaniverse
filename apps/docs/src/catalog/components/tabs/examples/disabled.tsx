import { Tabs } from '@yaniverse/react/components'

export default function Disabled() {
  return (
    <Tabs defaultValue="tab-1">
      <Tabs.List>
        <Tabs.Trigger value="tab-1">Tab 1</Tabs.Trigger>
        <Tabs.Trigger value="tab-2" disabled>
          Tab 2
        </Tabs.Trigger>
        <Tabs.Trigger value="tab-3">Tab 3</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="tab-1">Tab 1 Content.</Tabs.Content>
      <Tabs.Content value="tab-2">Tab 2 Content.</Tabs.Content>
      <Tabs.Content value="tab-3">Tab 3 Content.</Tabs.Content>
    </Tabs>
  )
}
