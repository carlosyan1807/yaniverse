import type { CardProps } from '@yaniverse/react/components'
import { Card } from '@yaniverse/react/components'

export default function Example(props: CardProps) {
  return (
    <Card {...props}>
      <Card.Body>{props.children}</Card.Body>
    </Card>
  )
}
