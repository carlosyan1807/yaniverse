import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { RatingGroup, RatingGroupContext } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: RatingGroup,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof RatingGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <RatingGroup count={5} defaultValue={3} {...args}>
      <RatingGroup.Label>评分</RatingGroup.Label>
      <RatingGroup.Control>
        <RatingGroupContext>
          {(api) =>
            api.items.map((index) => (
              <RatingGroup.Item key={index} index={index}>
                ★
              </RatingGroup.Item>
            ))
          }
        </RatingGroupContext>
      </RatingGroup.Control>
    </RatingGroup>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState(3)
    return (
      <StorySection description="value + onValueChange 外部持有分值（HiddenInput 由 Control 内置，随行）">
        <RatingGroup {...args} count={5} value={value} onValueChange={(details) => setValue(details.value)}>
          <RatingGroup.Label>评分</RatingGroup.Label>
          <RatingGroup.Control>
            <RatingGroupContext>
              {(api) =>
                api.items.map((index) => (
                  <RatingGroup.Item key={index} index={index}>
                    ★
                  </RatingGroup.Item>
                ))
              }
            </RatingGroupContext>
          </RatingGroup.Control>
        </RatingGroup>
        <output className="text-sm text-ink-dim">当前值：{value} 星</output>
      </StorySection>
    )
  },
} satisfies Story

export const HalfRating = {
  name: '半星',
  render: (args) => (
    <StorySection description="allowHalf 0.5 步进（半星渲染待 recipe 填充，键盘左右即 0.5 一档）">
      <RatingGroup {...args} count={5} defaultValue={2.5} allowHalf>
        <RatingGroup.Label>评分</RatingGroup.Label>
        <RatingGroup.Control>
          <RatingGroupContext>
            {(api) =>
              api.items.map((index) => (
                <RatingGroup.Item key={index} index={index}>
                  ★
                </RatingGroup.Item>
              ))
            }
          </RatingGroupContext>
        </RatingGroup.Control>
      </RatingGroup>
    </StorySection>
  ),
} satisfies Story

export const Disabled = {
  name: '禁用态',
  render: (args) => (
    <StorySection description="整机 disabled">
      <RatingGroup {...args} count={5} defaultValue={3} disabled>
        <RatingGroup.Label>评分</RatingGroup.Label>
        <RatingGroup.Control>
          <RatingGroupContext>
            {(api) =>
              api.items.map((index) => (
                <RatingGroup.Item key={index} index={index}>
                  ★
                </RatingGroup.Item>
              ))
            }
          </RatingGroupContext>
        </RatingGroup.Control>
      </RatingGroup>
    </StorySection>
  ),
} satisfies Story
