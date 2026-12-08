import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'

import { breadcrumbRecipe } from '@yaniverse/design/recipes'

import { Breadcrumb, Menu } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(breadcrumbRecipe.variants.variant)
const appearanceOptions = getKeys(breadcrumbRecipe.variants.appearance)

const meta = {
  component: Breadcrumb,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Breadcrumb>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Breadcrumb {...args}>
      <Breadcrumb.Item>首页</Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item>分类</Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item current>当前页面</Breadcrumb.Item>
    </Breadcrumb>
  ),
  play: async ({ canvasElement }) => {
    const current = canvasElement.querySelector('[aria-current="page"]')
    await expect(current).toBeInTheDocument()
    await expect(current).toHaveAttribute('data-current')
    await expect(current).toHaveTextContent('当前页面')
  },
} satisfies Story

export const Items = {
  name: '数据通道（items）',
  render: () => (
    <Breadcrumb
      items={[
        <a key="home" href="/">
          首页
        </a>,
        <a key="category" href="/category">
          分类
        </a>,
        '当前页面',
      ]}
    />
  ),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('[data-breadcrumb-item]')
    await expect(items).toHaveLength(3)
    await expect(canvasElement.querySelector('[aria-current="page"]')).toHaveTextContent('当前页面')
  },
} satisfies Story

export const Variants = {
  name: '变体矩阵',
  render: (args) => (
    <StorySection description="variant 全档">
      {variantOptions.map((variant) => (
        <Breadcrumb key={variant} {...args} variant={variant}>
          <Breadcrumb.Item>首页</Breadcrumb.Item>
          <Breadcrumb.Separator />
          <Breadcrumb.Item>分类</Breadcrumb.Item>
          <Breadcrumb.Separator />
          <Breadcrumb.Item current>当前页面</Breadcrumb.Item>
        </Breadcrumb>
      ))}
    </StorySection>
  ),
} satisfies Story

export const Appearances = {
  name: '落位双档',
  render: (args) => (
    <StorySection description="separate 项级 chrome / united 壳级 chrome（play 断言 bg-ui 落位）">
      {appearanceOptions.map((appearance) => (
        <Breadcrumb key={appearance} {...args} appearance={appearance} variant="subtle">
          <Breadcrumb.Item>首页</Breadcrumb.Item>
          <Breadcrumb.Separator />
          <Breadcrumb.Item>分类</Breadcrumb.Item>
          <Breadcrumb.Separator />
          <Breadcrumb.Item current>当前页面</Breadcrumb.Item>
        </Breadcrumb>
      ))}
    </StorySection>
  ),
  play: async ({ canvasElement }) => {
    // 完全体自动包单层 List：两档各一条 list
    const lists = [...canvasElement.querySelectorAll('[data-breadcrumb-list]')]
    await expect(lists).toHaveLength(2)
    const [separate, united] = lists
    // separate：chrome 在每项上（项带 bg-ui），list 透明
    await expect(separate?.className).not.toMatch(/bg-ui/)
    const separateItem = separate?.querySelector('[data-breadcrumb-item]')
    await expect(separateItem?.className).toMatch(/bg-ui/)
    // united：chrome 落 list 壳（壳带 bg-ui），项拍平成员态（无底色类）
    await expect(united?.className).toMatch(/bg-ui/)
    const unitedItems = [...(united?.querySelectorAll('[data-breadcrumb-item]') ?? [])]
    await expect(unitedItems.length).toBeGreaterThan(0)
    for (const item of unitedItems) {
      await expect((item as HTMLElement).className).not.toMatch(/bg-ui/)
    }
  },
} satisfies Story

export const Ellipsis = {
  name: '省略折叠',
  render: () => (
    <Breadcrumb>
      <Breadcrumb.Item>
        <a href="/">文档</a>
      </Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item>
        <a href="/components">组件</a>
      </Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item>
        <Menu>
          <Menu.Trigger asChild>
            <Breadcrumb.Ellipsis />
          </Menu.Trigger>
          <Menu.Content>
            <Menu.Item value="props">属性</Menu.Item>
            <Menu.Item value="customization">定制</Menu.Item>
          </Menu.Content>
        </Menu>
      </Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item current>当前页</Breadcrumb.Item>
    </Breadcrumb>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const trigger = canvas.getByRole('button', { name: '更多导航' })
    await expect(trigger).toBeInTheDocument()
    await userEvent.click(trigger)
    // Menu.Content 经 Portal 挂 document.body，不在 canvas 内
    const body = within(canvasElement.ownerDocument.body)
    const item = await body.findByText('属性')
    await expect(item).toBeInTheDocument()
  },
} satisfies Story

export const Translations = {
  name: '自定义文案',
  render: (args) => (
    <Breadcrumb {...args} translations={{ rootLabel: '导航路径', ellipsisLabel: '更多' }}>
      <Breadcrumb.Item>首页</Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item>
        <Breadcrumb.Ellipsis />
      </Breadcrumb.Item>
      <Breadcrumb.Separator />
      <Breadcrumb.Item current>当前页面</Breadcrumb.Item>
    </Breadcrumb>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('navigation', { name: '导航路径' })).toBeInTheDocument()
    await expect(canvas.getByRole('button', { name: '更多' })).toBeInTheDocument()
  },
} satisfies Story
