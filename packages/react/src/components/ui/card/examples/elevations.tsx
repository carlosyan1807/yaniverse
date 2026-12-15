import type { CardProps } from '@yaniverse/react/components'
import { Card } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

import { elevationOptions } from './shared.ts'

export default function Example(props: CardProps) {
  return (
    <StoryRow className="gap-4">
      {elevationOptions.map((elevation) => (
        <Card key={elevation} {...props} elevation={elevation}>
          <Card.Body>elevation: {String(elevation)}</Card.Body>
        </Card>
      ))}
    </StoryRow>
  )
}
