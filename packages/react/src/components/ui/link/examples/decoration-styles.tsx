import type { LinkProps } from '@yaniverse/react/components'
import { Link } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

import { decorationOptions, intentOptions } from './shared.ts'

export default function Example(props: LinkProps) {
  return (
    <>
      {decorationOptions.map((decoration) => (
        <StoryRow key={decoration} className="gap-x-4 gap-y-2">
          {intentOptions.map((intent) => (
            <Link key={intent} {...props} intent={intent} decoration={decoration} underline="always">
              {decoration}/{intent}
            </Link>
          ))}
        </StoryRow>
      ))}
    </>
  )
}
