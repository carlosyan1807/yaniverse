import type { CardProps } from '@yaniverse/react/components'
import { Card } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

import { variantOptions } from './shared.ts'

export default function Example(props: CardProps) {
  return (
    <StoryRow className="gap-4">
      {variantOptions.map((variant) => (
        <Card key={variant} {...props} variant={variant}>
          <Card.Body>variant: {String(variant)}</Card.Body>
        </Card>
      ))}
    </StoryRow>
  )
}
