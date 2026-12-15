import type { ListboxProps } from '@yaniverse/react/components'
import { Listbox } from '@yaniverse/react/components'

import type { Item } from './shared.tsx'
import { collection, disabledCollection } from './shared.tsx'

export default function Example(props: ListboxProps<Item>) {
  return (
    <>
      <Listbox {...props} disabled>
        <Listbox.Label>整框禁用</Listbox.Label>
        <Listbox.Content>
          {collection.items.map((item) => (
            <Listbox.Item key={item.value} item={item}>
              {item.label}
            </Listbox.Item>
          ))}
        </Listbox.Content>
      </Listbox>
      <Listbox {...props} collection={disabledCollection}>
        <Listbox.Label>单项禁用（葡萄）</Listbox.Label>
        <Listbox.Content>
          {disabledCollection.items.map((item) => (
            <Listbox.Item key={item.value} item={item}>
              {item.label}
            </Listbox.Item>
          ))}
        </Listbox.Content>
      </Listbox>
    </>
  )
}
