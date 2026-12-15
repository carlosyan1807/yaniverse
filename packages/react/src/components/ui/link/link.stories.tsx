import { Link } from '#/components/index.ts'
import preview from '#/stories/config/preview.ts'

import BasicExample from './examples/basic.tsx'
import DecorationStylesExample from './examples/decoration-styles.tsx'
import ExternalLinkExample from './examples/external-link.tsx'
import ExternalLinkNoIndicatorExample from './examples/external-link-no-indicator.tsx'
import UnderlineVariantsExample from './examples/underline-variants.tsx'
import WithLinkIndicatorExample from './examples/with-link-indicator.tsx'

const meta = preview.meta({
  component: Link,
  args: { children: 'Link 组件', href: '/' },
  // argTypes: {
  //   externalIcon: {
  //     description: '外链图标（ReactNode 或 false/null）',
  //   },
  // },
})

export const Basic = meta.story({ render: BasicExample, args: { intent: 'text', underline: 'hover' } })
export const UnderlineVariants = meta.story({ render: UnderlineVariantsExample })
export const DecorationStyles = meta.story({ render: DecorationStylesExample })
export const ExternalLink = meta.story({ render: ExternalLinkExample, args: { href: 'https://example.com' } })
export const ExternalLinkNoIndicator = meta.story({
  render: ExternalLinkNoIndicatorExample,
  args: { href: 'https://example.com', externalIndicator: false },
})
export const WithLinkIndicator = meta.story({ render: WithLinkIndicatorExample })
