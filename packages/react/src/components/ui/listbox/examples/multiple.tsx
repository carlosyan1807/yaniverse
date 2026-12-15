import type { ListboxProps } from '@yaniverse/react/components'
import { Listbox } from '@yaniverse/react/components'

import type { Item } from './shared.tsx'
import { collection } from './shared.tsx'

export default function Example(props: ListboxProps<Item>) {
  return (
    <Listbox {...props} selectionMode="multiple" defaultValue={['apple', 'banana']}>
      <Listbox.Label>选择水果（可多选）</Listbox.Label>
      <Listbox.Content>
        {collection.items.map((item) => (
          <Listbox.Item key={item.value} item={item}>
            {item.label}
          </Listbox.Item>
        ))}
      </Listbox.Content>
    </Listbox>
  )
}
