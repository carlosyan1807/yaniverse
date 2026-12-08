import type { Meta, StoryObj } from '@storybook/react-vite'

import { linkRecipe } from '@yaniverse/design/recipes'

import { IconChevronRight, IconLink, IconStar } from '#/components/icons/index.ts'
import { Link } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(linkRecipe.variants.intent)
const underlineOptions = getKeys(linkRecipe.variants.underline)
const decorationOptions = getKeys(linkRecipe.variants.decoration)

const meta = {
  component: Link,
  args: { children: 'Link 组件', href: '/' },
  // argTypes: {
  //   externalIcon: {
  //     description: '外链图标（ReactNode 或 false/null）',
  //   },
  // },
} satisfies Meta<typeof Link>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  args: { intent: 'text', underline: 'hover' },
} satisfies Story

export const UnderlineVariants = {
  name: '下划线样式',
  render: (args) => (
    <StorySection description="underline × intent（行 = underline 档，格文本 underline/intent）">
      {underlineOptions.map((underline) => (
        <StoryRow key={underline} className="gap-x-4 gap-y-2">
          {intentOptions.map((intent) => (
            <Link key={intent} {...args} intent={intent} underline={underline}>
              {underline}/{intent}
            </Link>
          ))}
        </StoryRow>
      ))}
    </StorySection>
  ),
} satisfies Story

export const DecorationStyles = {
  name: '线条装饰',
  render: (args) => (
    <StorySection description="decoration × intent（行 = decoration 档，配 underline=always）">
      {decorationOptions.map((decoration) => (
        <StoryRow key={decoration} className="gap-x-4 gap-y-2">
          {intentOptions.map((intent) => (
            <Link key={intent} {...args} intent={intent} decoration={decoration} underline="always">
              {decoration}/{intent}
            </Link>
          ))}
        </StoryRow>
      ))}
    </StorySection>
  ),
} satisfies Story

export const ExternalLink = {
  name: '外链',
  args: { href: 'https://example.com' },
} satisfies Story

export const ExternalLinkNoIndicator = {
  name: '外链无标记',
  args: { href: 'https://example.com', externalIndicator: false },
} satisfies Story

export const WithLinkIndicator = {
  name: '复合 Link.Indicator',
  render: (args) => (
    <StorySection description="前置 / 后置 / 外链带图标">
      <Link {...args} href="/docs">
        <Link.Indicator>
          <IconLink />
        </Link.Indicator>
        文档
      </Link>
      <Link {...args} href="/docs">
        文档
        <Link.Indicator>
          <IconChevronRight />
        </Link.Indicator>
      </Link>
      <Link {...args} href="https://example.com" intent="brand">
        <Link.Indicator>
          <IconStar />
        </Link.Indicator>
        外链带 Link.Indicator
      </Link>
    </StorySection>
  ),
} satisfies Story
