import type { Meta, StoryObj } from '@storybook/react-vite'

import { cardRecipe } from '@yaniverse/design/recipes'

import { Card } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const elevationOptions = getKeys(cardRecipe.variants.elevation)
const variantOptions = getKeys(cardRecipe.variants.variant)

const meta = {
  component: Card,
  args: { children: '卡片内容' },
  render: (args) => (
    <Card {...args}>
      <Card.Body>{args.children}</Card.Body>
    </Card>
  ),
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
} satisfies Story

export const Elevations = {
  name: '阴影层次',
  render: (args) => (
    <StorySection description="elevation 全档">
      <StoryRow className="gap-4">
        {elevationOptions.map((elevation) => (
          <Card key={elevation} {...args} elevation={elevation}>
            <Card.Body>elevation: {String(elevation)}</Card.Body>
          </Card>
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Variants = {
  name: '变体矩阵',
  render: (args) => (
    <StorySection description="variant 全档">
      <StoryRow className="gap-4">
        {variantOptions.map((variant) => (
          <Card key={variant} {...args} variant={variant}>
            <Card.Body>variant: {String(variant)}</Card.Body>
          </Card>
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Interactive = {
  name: '可交互卡片',
  args: { interactive: true },
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>可点击卡片</Card.Title>
        <Card.Description>hover 时阴影升一档，聚焦有 ring。</Card.Description>
      </Card.Header>
      <Card.Body>卡片正文内容。</Card.Body>
    </Card>
  ),
} satisfies Story

export const Media = {
  name: '媒体与叠加',
  render: (args) => (
    <StorySection description="顶部 banner 满宽 / overlay 背景叠加">
      <StoryRow className="gap-4">
        <Card {...args} className="w-64">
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

        <Card {...args} overlay className="w-64">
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
    </StorySection>
  ),
} satisfies Story
