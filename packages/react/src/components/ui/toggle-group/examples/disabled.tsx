import type { ToggleGroupProps } from '@yaniverse/react/components'
import { ToggleGroup } from '@yaniverse/react/components'

const alignItems = [
  { value: 'left', label: '左对齐' },
  { value: 'center', label: '居中' },
  { value: 'right', label: '右对齐' },
]

export default function Example(props: ToggleGroupProps) {
  return (
    <>
      <ToggleGroup {...props} defaultValue={['left']} disabled>
        {alignItems.map((item) => (
          <ToggleGroup.Item key={item.value} value={item.value} aria-label={item.label}>
            {item.label}
          </ToggleGroup.Item>
        ))}
      </ToggleGroup>
      <ToggleGroup {...props} defaultValue={['left']}>
        {alignItems.map((item, i) => (
          <ToggleGroup.Item key={item.value} value={item.value} aria-label={item.label} disabled={i === 1}>
            {item.label}
          </ToggleGroup.Item>
        ))}
      </ToggleGroup>
    </>
  )
}
