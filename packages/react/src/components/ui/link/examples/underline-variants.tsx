import type { LinkProps } from '@yaniverse/react/components'
import { Link } from '@yaniverse/react/components'

import { StoryRow } from '#/stories/components/index.ts'

import { intentOptions, underlineOptions } from './shared.ts'

export default function Example(props: LinkProps) {
  return (
    <>
      {underlineOptions.map((underline) => (
        <StoryRow key={underline} className="gap-x-4 gap-y-2">
          {intentOptions.map((intent) => (
            <Link key={intent} {...props} intent={intent} underline={underline}>
              {underline}/{intent}
            </Link>
          ))}
        </StoryRow>
      ))}
    </>
  )
}
