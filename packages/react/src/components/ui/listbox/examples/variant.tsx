import type { ListboxProps } from '@yaniverse/react/components'
import { Listbox } from '@yaniverse/react/components'

import type { Item } from './shared.tsx'
import { collection, variantOptions } from './shared.tsx'

export default function Example(props: ListboxProps<Item>) {
  return (
    <>
      {variantOptions.map((variant) => (
        <Listbox key={variant} {...props} variant={variant}>
          <Listbox.Label>variant={variant}</Listbox.Label>
          <Listbox.Input placeholder="搜索" />
          <Listbox.Content>
            {collection.items.map((item) => (
              <Listbox.Item key={item.value} item={item}>
                {item.label}
              </Listbox.Item>
            ))}
          </Listbox.Content>
        </Listbox>
      ))}
    </>
  )
}
