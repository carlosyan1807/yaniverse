import type { ComboboxProps } from '@yaniverse/react/components'
import { Combobox, useListCollection } from '@yaniverse/react/components'

import type { Item } from './shared.tsx'
import { fruitItems } from './shared.tsx'

export default function Example(props: ComboboxProps<Item>) {
  // `useListCollection` 是 React hook，必须在组件内调用（模块顶层无渲染上下文会崩）
  const { collection } = useListCollection({ initialItems: fruitItems })
  return (
    <Combobox {...props} collection={collection}>
      <Combobox.Control>
        <Combobox.Input placeholder="搜索水果" />
        <Combobox.IndicatorGroup>
          <Combobox.ClearTrigger />
          <Combobox.Trigger />
        </Combobox.IndicatorGroup>
      </Combobox.Control>
      <Combobox.Content>
        {collection.items.map((item) => (
          <Combobox.Item key={item.value} item={item}>
            {item.label}
          </Combobox.Item>
        ))}
      </Combobox.Content>
    </Combobox>
  )
}
