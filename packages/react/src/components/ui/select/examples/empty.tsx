import type { SelectProps } from '@yaniverse/react/components'
import { createListCollection, Select } from '@yaniverse/react/components'

const collection = createListCollection<{ label: string; value: string }>({ items: [] })

export default function Example(props: SelectProps) {
  return (
    <Select {...props} collection={collection}>
      <Select.Label>Fruit</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="Select fruit" />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Select.Content empty="No options available">
        {collection.items.map((item) => (
          <Select.Item key={item.value} item={item}>
            {item.label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select>
  )
}
