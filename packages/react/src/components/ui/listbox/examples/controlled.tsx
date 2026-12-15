import { useState } from 'react'

import type { ListboxProps } from '@yaniverse/react/components'
import { Listbox } from '@yaniverse/react/components'

import type { Item } from './shared.tsx'
import { collection } from './shared.tsx'

export default function Example(props: ListboxProps<Item>) {
  const [value, setValue] = useState<string[]>(['banana'])
  const labelOf = (v: string) => collection.items.find((item) => item.value === v)?.label ?? v
  return (
    <>
      <Listbox {...props} value={value} onValueChange={(details) => setValue(details.value)}>
        <Listbox.Label>选择水果</Listbox.Label>
        <Listbox.Content>
          {collection.items.map((item) => (
            <Listbox.Item key={item.value} item={item}>
              {item.label}
            </Listbox.Item>
          ))}
        </Listbox.Content>
      </Listbox>
      <output className="text-sm text-ink-dim">当前值：{value.map(labelOf).join('、') || '无'}</output>
    </>
  )
}
