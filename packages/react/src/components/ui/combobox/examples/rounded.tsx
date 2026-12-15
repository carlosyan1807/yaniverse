import { Combobox, useListCollection } from '@yaniverse/react/components'

import { fruitItems, roundedOptions } from './shared.tsx'

export default function Example() {
  const { collection } = useListCollection({ initialItems: fruitItems })
  return (
    <>
      {roundedOptions.map((rounded) => (
        <Combobox key={rounded} collection={collection} rounded={rounded}>
          <Combobox.Label>rounded={rounded}</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input placeholder="搜索" />
            <Combobox.IndicatorGroup>
              <Combobox.Trigger />
            </Combobox.IndicatorGroup>
          </Combobox.Control>
          <Combobox.Content>
            {collection.items.map((item) => (
              <Combobox.Item key={item.value} item={item}>
                {item.label}
              </Combobox.Item>
            ))}
          </Combobox.Content>
        </Combobox>
      ))}
    </>
  )
}
