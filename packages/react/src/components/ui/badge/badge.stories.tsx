import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'

import { badgeRecipe } from '@yaniverse/design/recipes'

import { Badge, Chip } from '#/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(badgeRecipe.variants.intent)
const variantOptions = getKeys(badgeRecipe.variants.variant)

const AnchorEl = () => <div className="size-10 rounded-md bg-ui" />

const meta = {
  component: Badge,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '锚点角标',
  render: () => (
    <Badge.Anchor>
      <AnchorEl />
      <Badge>5</Badge>
    </Badge.Anchor>
  ),
} satisfies Story

/** variant × intent 全矩阵（Anchor 统配）：行 = variant 键序，格内文本 = intent 名。 */
export const Variants = {
  name: '变体矩阵',
  render: () => (
    <div className="flex flex-col gap-6">
      {variantOptions.map((variant) => (
        <div key={variant} className="flex gap-6">
          {intentOptions.map((intent) => (
            <Badge.Anchor key={intent} variant={variant} intent={intent}>
              <AnchorEl />
              <Badge>{intent}</Badge>
            </Badge.Anchor>
          ))}
        </div>
      ))}
    </div>
  ),
} satisfies Story

export const Dot = {
  name: '圆点徽标（空内容自动退化）',
  render: () => (
    <div className="flex gap-6">
      {intentOptions.map((intent) => (
        <Badge key={intent} intent={intent} />
      ))}
    </div>
  ),
} satisfies Story

export const ForcedDot = {
  name: '强制圆点（隐藏内容）',
  render: () => (
    <div className="flex gap-6">
      {intentOptions.map((intent) => (
        <Badge.Anchor key={intent} intent={intent}>
          <AnchorEl />
          <Badge dot>5</Badge>
        </Badge.Anchor>
      ))}
    </div>
  ),
} satisfies Story

export const Bare = {
  name: '裸徽标',
  render: () => (
    <div className="flex items-center gap-3">
      <Badge>NEW</Badge>
      <Badge intent="success">+10%</Badge>
      <Badge variant="outline">DRAFT</Badge>
    </div>
  ),
} satisfies Story

export const InlineInChip = {
  name: 'chip 内嵌状态圆点',
  render: () => (
    <div className="flex gap-4">
      <Chip intent="success" variant="subtle">
        <Badge intent="success" />
        <Chip.Label>Online</Chip.Label>
      </Chip>
      <Chip intent="danger" variant="subtle">
        <Badge intent="danger" />
        <Chip.Label>Offline</Chip.Label>
      </Chip>
    </div>
  ),
} satisfies Story

export const Placements = {
  name: '角标位置',
  render: () => (
    <div className="flex gap-6">
      {(['top-start', 'top-end', 'bottom-start', 'bottom-end'] as const).map((placement) => (
        <Badge.Anchor key={placement} placement={placement}>
          <AnchorEl />
          <Badge>5</Badge>
        </Badge.Anchor>
      ))}
    </div>
  ),
} satisfies Story

export const Hidden = {
  name: '隐藏切换',
  render: () => (
    <Badge.Anchor>
      <AnchorEl />
      <Badge visible={false}>5</Badge>
    </Badge.Anchor>
  ),
  play: async ({ canvasElement }) => {
    const status = within(canvasElement).getByRole('status')
    await expect(status).toHaveAttribute('data-visible', 'false')
  },
} satisfies Story
