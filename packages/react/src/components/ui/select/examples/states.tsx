import type { SelectProps } from '@yaniverse/react/components'
import { createListCollection, Select } from '@yaniverse/react/components'

const collection = createListCollection({
  items: [
    { label: 'Apple', value: 'apple' },
    { label: 'Banana', value: 'banana' },
    { label: 'Cherry', value: 'cherry' },
    { label: 'Orange', value: 'orange', disabled: true },
    { label: 'Grape', value: 'grape' },
  ],
})

export default function Example(props: SelectProps) {
  return (
    <>
      <Select {...props} disabled collection={collection}>
        <Select.Label>Disabled component</Select.Label>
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
      <Select {...props} collection={collection}>
        <Select.Label>Disabled option</Select.Label>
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
      <Select {...props} invalid collection={collection}>
        <Select.Label>Invalid</Select.Label>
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
    </>
  )
}
