import { useState } from 'react'

import type { ComboboxProps } from '@yaniverse/react/components'
import { Combobox, useListCollection } from '@yaniverse/react/components'

import type { Item } from './shared.tsx'
import { fruitItems, labelOf } from './shared.tsx'

export default function Example(props: ComboboxProps<Item>) {
  const { collection } = useListCollection({ initialItems: fruitItems })
  const [value, setValue] = useState<string[]>(['banana'])
  return (
    <>
      <Combobox {...props} collection={collection} value={value} onValueChange={(details) => setValue(details.value)}>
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
      <output className="text-sm text-ink-dim">
        当前值：{value.map((v) => labelOf(collection.items, v)).join('、') || '无'}
      </output>
    </>
  )
}
