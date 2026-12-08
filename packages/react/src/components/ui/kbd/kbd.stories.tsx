import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import { kbdRecipe } from '@yaniverse/design/recipes'

import { Kbd } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(kbdRecipe.variants.variant)
const sizeOptions = getKeys(kbdRecipe.variants.size)
const appearanceOptions = getKeys(kbdRecipe.variants.appearance)

const meta = {
  component: Kbd,
  parameters: { layout: 'centered' },
  args: { children: 'mod' },
} satisfies Meta<typeof Kbd>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
} satisfies Story

export const InputModes = {
  name: '输入三态',
  render: () => (
    <StorySection description="裸串 / keyValue 查表 / keyValue+children 覆写">
      <StoryRow className="gap-3">
        <Kbd>A</Kbd>
        <Kbd keyValue="mod" />
        <Kbd keyValue="ctrl">Ctrl</Kbd>
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Variants = {
  name: '变体矩阵',
  render: (args) => (
    <StorySection description="variant 全档">
      <StoryRow className="gap-3">
        {variantOptions.map((variant) => (
          <Kbd key={variant} {...args} variant={variant} />
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Sizes = {
  name: '尺寸矩阵',
  render: (args) => (
    <StorySection description="size 全档">
      <StoryRow className="gap-3">
        {sizeOptions.map((size) => (
          <Kbd key={size} {...args} size={size} />
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Appearances = {
  name: '落位双档',
  render: () => (
    <StorySection description="appearance 落位：组件级 / 组级（compound 拍平，组件零 CSS 见档案）">
      {appearanceOptions.map((appearance) => (
        <Kbd.Group key={appearance} appearance={appearance} keyValues={['shift', 'tab']} />
      ))}
    </StorySection>
  ),
} satisfies Story

export const Group = {
  name: '组合键',
  render: () => (
    <StorySection description="keyValues 组合 / 尺寸跟随 / 自定义分隔符">
      <Kbd.Group keyValues={['mod', 'k']} />
      <Kbd.Group keyValues={['ctrl', 'shift', 'p']} size="sm" />
      <Kbd.Group separator=" 或 ">
        <Kbd>shift</Kbd>
        <Kbd>o</Kbd>
      </Kbd.Group>
    </StorySection>
  ),
} satisfies Story

export const ManualSeparator = {
  name: '手动分隔符',
  render: () => (
    <Kbd.Group>
      <Kbd keyValue="shift" />
      <Kbd.Separator>/</Kbd.Separator>
      <Kbd keyValue="tab" />
    </Kbd.Group>
  ),
} satisfies Story

export const Composition = {
  name: '组装与行文',
  render: () => (
    <StorySection description="Root 直组 / 行文内嵌 / Group 快捷">
      <StoryRow className="gap-3">
        <Kbd keyValue="mod" />
        <Kbd.Root>Ctrl</Kbd.Root>
      </StoryRow>
      <p>
        按 <Kbd keyValue="mod" /> 继续
      </p>
      <Kbd.Group keyValues={['mod', 'k']} />
    </StorySection>
  ),
} satisfies Story

export const SampleOutput = {
  name: 'sample 输出（元素逃生口）',
  render: () => (
    <StorySection>
      <StoryRow title="组合键里混排 samp：用户自己的语义元素原样透传">
        <Kbd.Group>
          <Kbd>Ctrl</Kbd>
          <Kbd.Separator />
          <Kbd>
            <samp>Alt</samp>
          </Kbd>
          <Kbd.Separator />
          <Kbd>Del</Kbd>
        </Kbd.Group>
      </StoryRow>
      <StoryRow title="abbr 同理：展开由用户自己给 title">
        <Kbd>
          <abbr title="Control">Ctrl</abbr>
        </Kbd>
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Platform = {
  name: '平台形态',
  render: () => (
    <StorySection description="useGlyphs 开关（mac 符号 vs 文字）">
      <Kbd.Group keyValues={['mod', 'enter']} useGlyphs />
      <Kbd.Group keyValues={['mod', 'enter']} useGlyphs={false} />
    </StorySection>
  ),
} satisfies Story

export const Aria = {
  name: '可访问性',
  play: async ({ canvasElement }) => {
    // 纯 kbd：无 role 改写；展开由内层 abbr[title] 承载（Default 为裸串 'mod'，恒有展开）
    const el = canvasElement.querySelector('kbd')
    await expect(el).not.toBeNull()
    await expect(el?.getAttribute('role')).toBeNull()
    const abbr = el?.querySelector('abbr[title]')
    await expect(abbr?.getAttribute('title')?.length).toBeGreaterThan(0)
  },
} satisfies Story
