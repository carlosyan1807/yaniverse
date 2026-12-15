import { useState } from 'react'

import type { SelectOpenChangeDetails, SelectProps } from '@yaniverse/react/components'
import { createListCollection, Select } from '@yaniverse/react/components'

const MOCK_ITEMS = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry' },
  { label: 'Orange', value: 'orange' },
  { label: 'Grape', value: 'grape' },
]

async function fetch(delay = 800) {
  return new Promise<typeof MOCK_ITEMS>((resolve) => {
    setTimeout(() => resolve(MOCK_ITEMS), delay)
  })
}

export default function Example(props: SelectProps) {
  const [items, setItems] = useState<typeof MOCK_ITEMS | null>(null)
  const [loading, setLoading] = useState(false)
  const collection = createListCollection({ items: items ?? [] })

  const handleOpenChange = async ({ open }: SelectOpenChangeDetails) => {
    if (open && items == null) {
      setLoading(true)
      try {
        const data = await fetch()
        setItems(data)
      } finally {
        setLoading(false)
      }
    }
  }

  return (
    <Select {...props} collection={collection} onOpenChange={handleOpenChange}>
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
        {loading ? (
          <div className="px-2 py-1 text-sm text-ink-dim">Loading...</div>
        ) : (
          collection.items.map((item) => (
            <Select.Item key={item.value} item={item}>
              {item.label}
            </Select.Item>
          ))
        )}
      </Select.Content>
    </Select>
  )
}
