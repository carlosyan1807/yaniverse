import type { LinkProps } from '@yaniverse/react/components'
import { Link } from '@yaniverse/react/components'

import { IconChevronRight, IconLink, IconStar } from '#/components/icons/index.ts'

export default function Example(props: LinkProps) {
  return (
    <>
      <Link {...props} href="/docs">
        <Link.Indicator>
          <IconLink />
        </Link.Indicator>
        文档
      </Link>
      <Link {...props} href="/docs">
        文档
        <Link.Indicator>
          <IconChevronRight />
        </Link.Indicator>
      </Link>
      <Link {...props} href="https://example.com" intent="brand">
        <Link.Indicator>
          <IconStar />
        </Link.Indicator>
        外链带 Link.Indicator
      </Link>
    </>
  )
}
