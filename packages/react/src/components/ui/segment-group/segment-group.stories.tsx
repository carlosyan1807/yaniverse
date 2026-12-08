import type { Meta, StoryObj } from '@storybook/react-vite'

import { segmentGroupRecipe } from '@yaniverse/design/recipes'

import { IconCheck } from '#/components/icons/index.ts'
import { SegmentGroup } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const intentOptions = getKeys(segmentGroupRecipe.variants.intent)
const indicatorFitOptions = getKeys(segmentGroupRecipe.variants.indicatorFit)
const sizeOptions = getKeys(segmentGroupRecipe.variants.size)

/** 图标由 story 自备（内置生成组件），验证 SegmentGroupItem 与 Icon 体系解耦 */
const checkIcon = <IconCheck />

const items = ['日', '周', '月']

const meta = {
  component: SegmentGroup,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof SegmentGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <SegmentGroup {...args} defaultValue="日">
      <SegmentGroup.List>
        {items.map((item) => (
          <SegmentGroup.Item key={item} value={item}>
            <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
          </SegmentGroup.Item>
        ))}
      </SegmentGroup.List>
    </SegmentGroup>
  ),
} satisfies Story

export const WithIcon = {
  name: '带图标',
  render: (args) => (
    <SegmentGroup {...args} defaultValue="日">
      <SegmentGroup.List>
        {items.map((item) => (
          <SegmentGroup.Item key={item} value={item}>
            {checkIcon}
            <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
          </SegmentGroup.Item>
        ))}
      </SegmentGroup.List>
    </SegmentGroup>
  ),
} satisfies Story

export const WithLabel = {
  name: '带标签',
  render: (args) => (
    <SegmentGroup {...args} defaultValue="日">
      <SegmentGroup.Label>周期</SegmentGroup.Label>
      <SegmentGroup.List>
        {items.map((item) => (
          <SegmentGroup.Item key={item} value={item}>
            <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
          </SegmentGroup.Item>
        ))}
      </SegmentGroup.List>
    </SegmentGroup>
  ),
} satisfies Story

export const IndicatorFit = {
  name: '指示器贴合度',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="inset = 比凹槽小一圈（缺省，凹槽 p-1）；flush = 滑块即凹槽（凹槽 p-0）">
      {indicatorFitOptions.map((indicatorFit) => (
        <SegmentGroup key={indicatorFit} {...args} indicatorFit={indicatorFit} defaultValue="日">
          <SegmentGroup.Label>{indicatorFit}</SegmentGroup.Label>
          <SegmentGroup.List>
            {items.map((item) => (
              <SegmentGroup.Item key={item} value={item}>
                <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
              </SegmentGroup.Item>
            ))}
          </SegmentGroup.List>
        </SegmentGroup>
      ))}
    </StorySection>
  ),
} satisfies Story

export const CustomIndicator = {
  name: '自绘指示器',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="indicator={false} 关掉内置滑块，用导出的 Indicator 自拼（几何变量仍由 zag 注入，元素可 asChild 替换）">
      <SegmentGroup {...args} defaultValue="日">
        <SegmentGroup.List indicator={false}>
          <SegmentGroup.Indicator asChild>
            <span className="bg-linear-to-r from-primary to-info" />
          </SegmentGroup.Indicator>
          {items.map((item) => (
            <SegmentGroup.Item key={item} value={item}>
              <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
            </SegmentGroup.Item>
          ))}
        </SegmentGroup.List>
      </SegmentGroup>
    </StorySection>
  ),
} satisfies Story

export const Axes = {
  name: '轴矩阵',
  parameters: { layout: 'padded' },
  render: (args) => (
    <StorySection description="intent × size（label 标注组合；凹槽底色在 List 上，Label 是它的兄弟）">
      {intentOptions.map((intent) =>
        sizeOptions.map((size) => (
          <SegmentGroup key={`${intent}-${size}`} {...args} intent={intent} size={size} defaultValue="日">
            <SegmentGroup.Label>
              {intent}/{size}
            </SegmentGroup.Label>
            <SegmentGroup.List>
              {items.map((item) => (
                <SegmentGroup.Item key={item} value={item}>
                  <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
                </SegmentGroup.Item>
              ))}
            </SegmentGroup.List>
          </SegmentGroup>
        )),
      )}
    </StorySection>
  ),
} satisfies Story

export const Vertical = {
  name: '垂直排布',
  args: { orientation: 'vertical' as const },
  render: (args) => (
    <StorySection description="纵向：凹槽列排，indicator 沿 top 轴游动（List 自读 context 盖 data-orientation）">
      {indicatorFitOptions.map((indicatorFit) => (
        <SegmentGroup key={indicatorFit} {...args} indicatorFit={indicatorFit} defaultValue="日">
          <SegmentGroup.Label>{indicatorFit}</SegmentGroup.Label>
          <SegmentGroup.List>
            {items.map((item) => (
              <SegmentGroup.Item key={item} value={item}>
                <SegmentGroup.ItemText>{item}</SegmentGroup.ItemText>
              </SegmentGroup.Item>
            ))}
          </SegmentGroup.List>
        </SegmentGroup>
      ))}
    </StorySection>
  ),
} satisfies Story
