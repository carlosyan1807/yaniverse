import { useState } from 'react'

import type { ToggleGroupProps } from '@yaniverse/react/components'
import { ToggleGroup } from '@yaniverse/react/components'

const alignItems = [
  { value: 'left', label: '左对齐' },
  { value: 'center', label: '居中' },
  { value: 'right', label: '右对齐' },
]

export default function Example(props: ToggleGroupProps) {
  const [value, setValue] = useState<string[]>(['left'])
  return (
    <>
      <ToggleGroup {...props} value={value} onValueChange={(details) => setValue(details.value)}>
        {alignItems.map((item) => (
          <ToggleGroup.Item key={item.value} value={item.value} aria-label={item.label}>
            {item.label}
          </ToggleGroup.Item>
        ))}
      </ToggleGroup>
      <output className="text-sm text-ink-dim">当前值：{value.join('、') || '无'}</output>
    </>
  )
}
