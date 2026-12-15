import { Combobox, useListCollection } from '@yaniverse/react/components'

import { fruitItems, sizeOptions } from './shared.tsx'

export default function Example() {
  const { collection } = useListCollection({ initialItems: fruitItems })
  return (
    <>
      {sizeOptions.map((size) => (
        <Combobox key={size} collection={collection} size={size}>
          <Combobox.Label>size={size}</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input placeholder="搜索" />
            <Combobox.IndicatorGroup>
              <Combobox.Trigger />
            </Combobox.IndicatorGroup>
          </Combobox.Control>
          <Combobox.Content>
            <Combobox.ItemGroup>
              <Combobox.ItemGroupLabel>水果</Combobox.ItemGroupLabel>
              {collection.items.map((item) => (
                <Combobox.Item key={item.value} item={item}>
                  {item.label}
                </Combobox.Item>
              ))}
            </Combobox.ItemGroup>
          </Combobox.Content>
        </Combobox>
      ))}
    </>
  )
}
