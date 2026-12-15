import type { ToggleGroupProps } from '@yaniverse/react/components'
import { ToggleGroup } from '@yaniverse/react/components'

const styleItems = [
  { value: 'bold', label: '加粗' },
  { value: 'italic', label: '斜体' },
  { value: 'underline', label: '下划线' },
]

export default function Example(props: ToggleGroupProps) {
  return (
    <ToggleGroup {...props} defaultValue={['bold']} multiple>
      {styleItems.map((item) => (
        <ToggleGroup.Item key={item.value} value={item.value} aria-label={item.label}>
          {item.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup>
  )
}
