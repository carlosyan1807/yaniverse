import { useState } from 'react'

import type { SelectProps } from '@yaniverse/react/components'
import { createListCollection, Field, Select } from '@yaniverse/react/components'

const collection = createListCollection({
  items: [
    { label: 'Apple', value: 'apple' },
    { label: 'Banana', value: 'banana' },
    { label: 'Cherry', value: 'cherry' },
    { label: 'Orange', value: 'orange' },
    { label: 'Grape', value: 'grape' },
  ],
})

export default function Example(props: SelectProps) {
  const [value, setValue] = useState<string[]>([])

  return (
    <Field.Root invalid={value.length < 1}>
      <Field.Label>Fruit</Field.Label>
      <Select {...props} collection={collection} value={value} onValueChange={(details) => setValue(details.value)}>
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
      <Field.ErrorText>Please select a fruit</Field.ErrorText>
    </Field.Root>
  )
}
