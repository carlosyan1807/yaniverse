import type { SelectProps } from '@yaniverse/react/components'
import { createListCollection, Select } from '@yaniverse/react/components'

const collection = createListCollection({
  items: [
    { icon: '🍎', label: 'Apple', value: 'apple', price: 1.23, description: 'Crisp and sweet' },
    { icon: '🍌', label: 'Banana', value: 'banana', price: 2.34, description: 'Soft and mellow' },
    { icon: '🍒', label: 'Cherry', value: 'cherry', price: 3.45, description: 'Sweet and tart' },
  ],
  itemToString: (item) => `${item.icon}${item.label}`,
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
          <Select.ClearTrigger />
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Select.Content>
        {collection.items.map((item) => (
          <Select.Item
            classNames={{ trailing: 'text-sm' }}
            key={item.value}
            leading={item.icon}
            item={item}
            trailing={`$${item.price}`}
            description={item.description}>
            {item.label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select>
  )
}
