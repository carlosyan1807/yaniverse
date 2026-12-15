import type { SelectProps } from '@yaniverse/react/components'
import { createListCollection, Select } from '@yaniverse/react/components'

const collection = createListCollection({
  items: [
    { label: 'Orange', value: 'orange', type: 'Citrus' },
    { label: 'Lemon', value: 'lemon', type: 'Citrus' },
    { label: 'Strawberry', value: 'strawberry', type: 'Berry' },
    { label: 'Blueberry', value: 'blueberry', type: 'Berry' },
  ],
  groupBy: (item) => item.type,
})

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
      <Select.Content>
        {collection.group().map(([type, group]) => (
          <Select.ItemGroup key={type}>
            <Select.ItemGroupLabel>{type}</Select.ItemGroupLabel>
            {group.map((item) => (
              <Select.Item key={item.value} item={item}>
                {item.label}
              </Select.Item>
            ))}
          </Select.ItemGroup>
        ))}
      </Select.Content>
    </Select>
  )
}
