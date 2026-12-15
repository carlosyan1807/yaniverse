import type { ListboxProps } from '@yaniverse/react/components'
import { Listbox } from '@yaniverse/react/components'

import type { Item } from './shared.tsx'
import { berryItems, citrusItems, groupedCollection } from './shared.tsx'

export default function Example(props: ListboxProps<Item>) {
  return (
    <Listbox {...props} collection={groupedCollection}>
      <Listbox.Label>选择水果</Listbox.Label>
      <Listbox.Content>
        <Listbox.ItemGroup>
          <Listbox.ItemGroupLabel>柑橘</Listbox.ItemGroupLabel>
          {citrusItems.map((item) => (
            <Listbox.Item key={item.value} item={item}>
              {item.label}
            </Listbox.Item>
          ))}
        </Listbox.ItemGroup>
        <Listbox.ItemGroup>
          <Listbox.ItemGroupLabel>浆果</Listbox.ItemGroupLabel>
          {berryItems.map((item) => (
            <Listbox.Item key={item.value} item={item}>
              {item.label}
            </Listbox.Item>
          ))}
        </Listbox.ItemGroup>
      </Listbox.Content>
    </Listbox>
  )
}
