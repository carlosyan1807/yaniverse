import type { Meta, StoryObj } from '@storybook/react-vite'
import type { CSSProperties } from 'react'
import { useState } from 'react'

import { splitterRecipe } from '@yaniverse/design/recipes'

import { SegmentGroup, Splitter } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

const variantOptions = getKeys(splitterRecipe.variants.variant)
const intentOptions = getKeys(splitterRecipe.variants.intent)
const orientationOptions = ['horizontal', 'vertical'] as const

const meta = {
  component: Splitter,
  parameters: { layout: 'centered' },
  args: {
    panels: [{ id: 'a' }, { id: 'b' }],
    defaultSize: [50, 50],
  },
} satisfies Meta<typeof Splitter>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <div className="h-64 w-96">
      <Splitter {...args}>
        <Splitter.Panel id="a" className="grid place-items-center">
          面板 A
        </Splitter.Panel>
        <Splitter.ResizeTrigger id="a:b" aria-label="调整大小" />
        <Splitter.Panel id="b" className="grid place-items-center">
          面板 B
        </Splitter.Panel>
      </Splitter>
    </div>
  ),
} satisfies Story

export const Variant = {
  name: '变体',
  render: (args) => {
    const [variant, setVariant] = useState<(typeof variantOptions)[number]>('subtle')
    const [intent, setIntent] = useState<(typeof intentOptions)[number]>('neutral')
    const [orientation, setOrientation] = useState<(typeof orientationOptions)[number]>('horizontal')
    return (
      <StorySection description="variant/intent/orientation">
        <div className="flex flex-col items-start justify-center gap-2">
          <SegmentGroup
            value={variant}
            onValueChange={(e) => setVariant((e.value ?? 'subtle') as (typeof variantOptions)[number])}
            intent="primary">
            <SegmentGroup.Label>variant</SegmentGroup.Label>
            <SegmentGroup.List>
              {variantOptions.map((variant) => (
                <SegmentGroup.Item value={variant}>
                  <SegmentGroup.ItemText>{variant}</SegmentGroup.ItemText>
                </SegmentGroup.Item>
              ))}
            </SegmentGroup.List>
          </SegmentGroup>
          <SegmentGroup
            value={intent}
            onValueChange={(e) => setIntent((e.value ?? 'neutral') as (typeof intentOptions)[number])}
            intent="primary">
            <SegmentGroup.Label>intent</SegmentGroup.Label>
            <SegmentGroup.List>
              {intentOptions.map((intent) => (
                <SegmentGroup.Item value={intent}>
                  <SegmentGroup.ItemText>{intent}</SegmentGroup.ItemText>
                </SegmentGroup.Item>
              ))}
            </SegmentGroup.List>
          </SegmentGroup>
          <SegmentGroup
            value={orientation}
            onValueChange={(e) => setOrientation((e.value ?? 'horizontal') as (typeof orientationOptions)[number])}
            intent="primary">
            <SegmentGroup.Label>orientation</SegmentGroup.Label>
            <SegmentGroup.List>
              {orientationOptions.map((orientation) => (
                <SegmentGroup.Item value={orientation}>
                  <SegmentGroup.ItemText>{orientation}</SegmentGroup.ItemText>
                </SegmentGroup.Item>
              ))}
            </SegmentGroup.List>
          </SegmentGroup>
        </div>
        <div className="h-64 w-96">
          <Splitter {...args} variant={variant} intent={intent} orientation={orientation}>
            <Splitter.Panel id="a" className="grid place-items-center border border-seam">
              面板 A
            </Splitter.Panel>
            <Splitter.ResizeTrigger id="a:b" aria-label="调整大小" />
            <Splitter.Panel id="b" className="grid place-items-center border border-seam">
              面板 B
            </Splitter.Panel>
          </Splitter>
        </div>
      </StorySection>
    )
  },
} satisfies Story

export const Collapsible = {
  name: '可折叠',
  render: (args) => (
    <StorySection description="面板 collapsible + collapsedSize/minSize/maxSize 约束（双击手柄折叠，侧边栏范式）">
      <div className="h-64 w-96">
        <Splitter
          {...args}
          defaultSize={[20, 80]}
          panels={[
            { id: 'a', collapsible: true, collapsedSize: 5, minSize: 10, maxSize: 40 },
            { id: 'b', minSize: 50 },
          ]}>
          <Splitter.Panel id="a" className="grid place-items-center">
            侧边栏（双击折叠）
          </Splitter.Panel>
          <Splitter.ResizeTrigger id="a:b" aria-label="调整大小" />
          <Splitter.Panel id="b" className="grid place-items-center">
            面板 B
          </Splitter.Panel>
        </Splitter>
      </div>
    </StorySection>
  ),
} satisfies Story

export const Variable = {
  name: '变量定制',
  render: (args) => (
    <div className="h-64 w-96">
      {/* 调色板与尺寸均可整组接管：inline 永胜 compound class；本体变量打在 root 上即对全件生效 */}
      <Splitter
        {...args}
        style={
          {
            '--splitter-indicator-color': 'var(--color-primary)',
            '--splitter-indicator-color-hover': 'var(--color-primary-hover)',
            '--splitter-handle-length': 'calc(var(--spacing) * 10)',
          } as CSSProperties
        }>
        <Splitter.Panel id="a" className="grid place-items-center">
          面板 A
        </Splitter.Panel>
        <Splitter.ResizeTrigger id="a:b" aria-label="调整大小" />
        <Splitter.Panel id="b" className="grid place-items-center">
          面板 B
        </Splitter.Panel>
      </Splitter>
    </div>
  ),
} satisfies Story

export const Custom = {
  name: '自定义子节点',
  render: (args) => (
    <div className="h-64 w-96">
      <Splitter {...args}>
        <Splitter.Panel id="a" className="grid place-items-center">
          面板 A
        </Splitter.Panel>
        {/* children 逃生口：自定义内容替换默认的 separator + indicator 组合 */}
        <Splitter.ResizeTrigger id="a:b" aria-label="调整大小">
          <span aria-hidden className="text-xs text-ink-dim">
            ⋮
          </span>
        </Splitter.ResizeTrigger>
        <Splitter.Panel id="b" className="grid place-items-center">
          面板 B
        </Splitter.Panel>
      </Splitter>
    </div>
  ),
} satisfies Story

export const Preview = {
  name: '页面预览',
  render: (args) => (
    <div className="h-[90dvh] w-[90dvw] rounded-md bg-surface bg-radial from-seam from-[1px] to-transparent to-[1px] bg-size-[1em_1em] bg-center">
      <Splitter {...args} panels={[{ id: 'a', minSize: 20 }, { id: 'b' }]} defaultSize={[100, 0]}>
        <Splitter.Panel id="a" className="rounded-md border border-seam bg-canvas">
          页面预览
        </Splitter.Panel>
        <Splitter.ResizeTrigger id="a:b" />
        <Splitter.Panel id="b"></Splitter.Panel>
      </Splitter>
    </div>
  ),
} satisfies Story
