import type { ComboboxProps } from '@yaniverse/react/components'
import { Combobox, useListCollection } from '@yaniverse/react/components'

import type { Item } from './shared.tsx'
import { disabledItems, fruitItems, variantOptions } from './shared.tsx'

export default function Example(props: ComboboxProps<Item>) {
  return (
    <>
      {variantOptions.map((variant) => (
        <StatesDemo key={variant} {...props} variant={variant} />
      ))}
    </>
  )
}

function StatesDemo(props: Omit<ComboboxProps<Item>, 'collection'>) {
  const { collection } = useListCollection({ initialItems: fruitItems })
  const { collection: disabledCollection } = useListCollection({ initialItems: disabledItems })
  return (
    <>
      <Combobox {...props} collection={collection} disabled>
        <Combobox.Label>variant={props.variant} disabled=true</Combobox.Label>
        <Combobox.Control>
          <Combobox.Input placeholder="搜索水果" />
          <Combobox.IndicatorGroup>
            <Combobox.ClearTrigger />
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
      <Combobox {...props} collection={disabledCollection}>
        <Combobox.Label>variant={props.variant} 单项禁用（葡萄）</Combobox.Label>
        <Combobox.Control>
          <Combobox.Input placeholder="搜索水果" />
          <Combobox.IndicatorGroup>
            <Combobox.ClearTrigger />
            <Combobox.Trigger />
          </Combobox.IndicatorGroup>
        </Combobox.Control>
        <Combobox.Content>
          {disabledCollection.items.map((item) => (
            <Combobox.Item key={item.value} item={item}>
              {item.label}
            </Combobox.Item>
          ))}
        </Combobox.Content>
      </Combobox>
      <Combobox {...props} collection={disabledCollection} invalid>
        <Combobox.Label>variant={props.variant} invalid=true</Combobox.Label>
        <Combobox.Control>
          <Combobox.Input placeholder="搜索水果" />
          <Combobox.IndicatorGroup>
            <Combobox.ClearTrigger />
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
    </>
  )
}
