import { Switch } from '@yaniverse/react/components'

export default function Example() {
  return (
    <Switch.Root defaultChecked>
      <Switch.Control>
        <Switch.Thumb>
          <span>🌞</span>
        </Switch.Thumb>
      </Switch.Control>
      <Switch.Label>带图标装饰</Switch.Label>
    </Switch.Root>
  )
}
