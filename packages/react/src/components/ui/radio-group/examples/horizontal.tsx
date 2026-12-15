import type { RadioGroupProps } from '@yaniverse/react/components'
import { RadioGroup } from '@yaniverse/react/components'

export default function Example(props: RadioGroupProps) {
  return (
    <RadioGroup {...props} defaultValue="a">
      <RadioGroup.Item value="a">
        <RadioGroup.ItemControl />
        <RadioGroup.ItemText>选项 A</RadioGroup.ItemText>
      </RadioGroup.Item>
      <RadioGroup.Item value="b">
        <RadioGroup.ItemControl />
        <RadioGroup.ItemText>选项 B</RadioGroup.ItemText>
      </RadioGroup.Item>
      <RadioGroup.Item value="c">
        <RadioGroup.ItemControl />
        <RadioGroup.ItemText>选项 C</RadioGroup.ItemText>
      </RadioGroup.Item>
    </RadioGroup>
  )
}
