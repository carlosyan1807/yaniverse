import type { ListboxProps } from '@yaniverse/react/components'
import { Listbox } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

import type { Item } from './shared.tsx'
import { collection, sizeOptions } from './shared.tsx'

export default function Example(props: ListboxProps<Item>) {
  return (
    <StoryRow>
      {sizeOptions.map((size) => (
        <Listbox key={size} {...props} size={size}>
          <Listbox.Label>size={size}</Listbox.Label>
          <Listbox.Input placeholder="搜索" />
          <Listbox.Content>
            <Listbox.ItemGroup>
              <Listbox.ItemGroupLabel>水果</Listbox.ItemGroupLabel>
              {collection.items.map((item) => (
                <Listbox.Item key={item.value} item={item}>
                  {item.label}
                </Listbox.Item>
              ))}
            </Listbox.ItemGroup>
          </Listbox.Content>
        </Listbox>
      ))}
    </StoryRow>
  )
}
