import { useState } from 'react'

import type { TabsProps } from '@yaniverse/react/components'
import { Tabs } from '@yaniverse/react/components'

export default function Example(props: TabsProps) {
  const [value, setValue] = useState('tab1')

  return (
    <>
      <output className="text-sm text-ink-dim">Selected: {value}</output>
      <Tabs {...props} value={value} onValueChange={(details) => setValue(details.value)}>
        <Tabs.List>
          <Tabs.Trigger value="tab1">Tab One</Tabs.Trigger>
          <Tabs.Trigger value="tab2">Tab Two</Tabs.Trigger>
          <Tabs.Trigger value="tab3">Tab Three</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="tab1">First panel content</Tabs.Content>
        <Tabs.Content value="tab2">Second panel content</Tabs.Content>
        <Tabs.Content value="tab3">Third panel content</Tabs.Content>
      </Tabs>
    </>
  )
}
