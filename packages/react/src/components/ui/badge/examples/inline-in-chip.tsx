import { Badge, Chip } from '@yaniverse/react/components'

export default function Example() {
  return (
    <div className="flex gap-4">
      <Chip intent="success" variant="subtle">
        <Badge intent="success" />
        <Chip.Label>Online</Chip.Label>
      </Chip>
      <Chip intent="danger" variant="subtle">
        <Badge intent="danger" />
        <Chip.Label>Offline</Chip.Label>
      </Chip>
    </div>
  )
}
