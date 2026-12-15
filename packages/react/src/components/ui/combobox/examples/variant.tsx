import { Combobox, useListCollection } from '@yaniverse/react/components'

import { fruitItems, variantOptions } from './shared.tsx'

export default function Example() {
  const { collection } = useListCollection({ initialItems: fruitItems })
  return (
    <>
      {variantOptions.map((variant) => (
        <Combobox key={variant} collection={collection} variant={variant}>
          <Combobox.Label>variant={variant}</Combobox.Label>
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
