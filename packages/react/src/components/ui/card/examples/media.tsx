import type { CardProps } from '@yaniverse/react/components'
import { Card } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

export default function Example(props: CardProps) {
  return (
    <StoryRow className="gap-4">
      <Card {...props} className="w-64">
        <Card.Media>
          <img
            alt="banner 示例"
            className="h-32 w-full object-cover"
            src="https://picsum.photos/seed/card-banner/320/128"
          />
        </Card.Media>
        <Card.Header>顶部 banner</Card.Header>
        <Card.Body>媒体在顶部满宽铺开。</Card.Body>
      </Card>

      <Card {...props} overlay className="w-64">
        <Card.Media>
          <img
            alt="背景示例"
            className="h-full w-full object-cover"
            src="https://picsum.photos/seed/card-overlay/320/240"
          />
        </Card.Media>
        <Card.Header className="text-white">背景叠加</Card.Header>
        <Card.Body className="text-white/90">媒体铺满作背景，内容层叠加其上。</Card.Body>
        <Card.Footer className="text-white/70">底部信息</Card.Footer>
      </Card>
    </StoryRow>
  )
}
