import type { ComboboxProps } from '@yaniverse/react/components'
import { Combobox, useListCollection } from '@yaniverse/react/components'

import type { Item } from './shared.tsx'
import { berryItems, citrusItems } from './shared.tsx'

export default function Example(props: ComboboxProps<Item>) {
  const { collection } = useListCollection({ initialItems: [...citrusItems, ...berryItems] })
  return (
    <Combobox {...props} collection={collection}>
      <Combobox.Control>
        <Combobox.Input placeholder="搜索水果" />
        <Combobox.IndicatorGroup>
          <Combobox.ClearTrigger />
          <Combobox.Trigger />
        </Combobox.IndicatorGroup>
      </Combobox.Control>
      <Combobox.Content>
        <Combobox.ItemGroup>
          <Combobox.ItemGroupLabel>柑橘</Combobox.ItemGroupLabel>
          {citrusItems.map((item) => (
            <Combobox.Item key={item.value} item={item}>
              {item.label}
            </Combobox.Item>
          ))}
        </Combobox.ItemGroup>
        <Combobox.ItemGroup>
          <Combobox.ItemGroupLabel>浆果</Combobox.ItemGroupLabel>
          {berryItems.map((item) => (
            <Combobox.Item key={item.value} item={item}>
              {item.label}
            </Combobox.Item>
          ))}
        </Combobox.ItemGroup>
      </Combobox.Content>
    </Combobox>
  )
}
