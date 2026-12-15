import { Badge } from '@yaniverse/react/components'

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <Badge>NEW</Badge>
      <Badge intent="success">+10%</Badge>
      <Badge variant="outline">DRAFT</Badge>
    </div>
  )
}
