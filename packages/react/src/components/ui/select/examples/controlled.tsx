import { useState } from 'react'

import type { SelectProps } from '@yaniverse/react/components'
import { createListCollection, Select } from '@yaniverse/react/components'

const collection = createListCollection({
  items: [
    { label: 'Apple', value: 'apple' },
    { label: 'Banana', value: 'banana' },
    { label: 'Cherry', value: 'cherry' },
  ],
})

export default function Example(props: SelectProps) {
  const [value, setValue] = useState(['banana'])

  return (
    <>
      <Select {...props} collection={collection} value={value} onValueChange={(details) => setValue(details.value)}>
        <Select.Label>Fruit</Select.Label>
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="Select fruit" />
          </Select.Trigger>
          <Select.IndicatorGroup>
            <Select.ClearTrigger />
            <Select.Indicator />
          </Select.IndicatorGroup>
        </Select.Control>
        <Select.Content>
          {collection.items.map((item) => (
            <Select.Item key={item.value} item={item}>
              {item.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select>
      <output className="text-sm text-ink-dim">Current value: {value.join(', ') || 'none'}</output>
    </>
  )
}
