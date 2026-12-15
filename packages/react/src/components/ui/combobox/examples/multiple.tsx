import { useMemo, useState } from 'react'

import { Chip, Combobox, createListCollection } from '@yaniverse/react/components'

import { fruitItems, labelOf } from './shared.tsx'

export default function Example() {
  const [searchValue, setSearchValue] = useState('')
  const [value, setValue] = useState<string[]>(['apple', 'banana'])
  const filteredItems = useMemo(() => fruitItems.filter((item) => item.label.includes(searchValue)), [searchValue])
  const collection = useMemo(() => createListCollection({ items: filteredItems }), [filteredItems])
  return (
    <>
      {value.length > 0 ? (
        <div className="mb-2 flex flex-wrap gap-1">
          {value.map((v) => (
            <Chip key={v}>
              <Chip.Label>{labelOf(fruitItems, v)}</Chip.Label>
            </Chip>
          ))}
        </div>
      ) : null}
      <Combobox
        multiple
        value={value}
        collection={collection}
        onValueChange={(details) => setValue(details.value)}
        onInputValueChange={(details) => setSearchValue(details.inputValue)}>
        <Combobox.Label>multiple=true</Combobox.Label>
        <Combobox.Control>
          <Combobox.Input placeholder="搜索水果" />
          <Combobox.IndicatorGroup>
            <Combobox.Trigger />
          </Combobox.IndicatorGroup>
        </Combobox.Control>
        <Combobox.Content>
          {filteredItems.map((item) => (
            <Combobox.Item key={item.value} item={item}>
              {item.label}
            </Combobox.Item>
          ))}
        </Combobox.Content>
      </Combobox>
    </>
  )
}
