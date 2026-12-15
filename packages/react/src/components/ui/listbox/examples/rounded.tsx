import type { ListboxProps } from '@yaniverse/react/components'
import { Listbox } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

import type { Item } from './shared.tsx'
import { collection, roundedOptions } from './shared.tsx'

export default function Example(props: ListboxProps<Item>) {
  return (
    <StoryRow>
      {roundedOptions.map((rounded) => (
        <Listbox key={rounded} {...props} rounded={rounded}>
          <Listbox.Label>rounded={rounded}</Listbox.Label>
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
    </StoryRow>
  )
}
