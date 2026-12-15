import type { CardProps } from '@yaniverse/react/components'
import { Card } from '@yaniverse/react/components'

export default function Example(props: CardProps) {
  return (
    <Card {...props}>
      <Card.Header>
        <Card.Title>可点击卡片</Card.Title>
        <Card.Description>hover 时阴影升一档，聚焦有 ring。</Card.Description>
      </Card.Header>
      <Card.Body>卡片正文内容。</Card.Body>
    </Card>
  )
}
