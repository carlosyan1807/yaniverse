import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { TagsInput, TagsInputContext } from '#/components/index.ts'
import { StorySection } from '#/stories/components/index.ts'

const meta = {
  component: TagsInput,
  parameters: { layout: 'centered' },
} satisfies Meta<typeof TagsInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <TagsInput defaultValue={['React', 'Vue']} {...args}>
      <TagsInput.Label>技术标签</TagsInput.Label>
      <TagsInput.Control>
        <TagsInputContext>
          {(api) =>
            api.value.map((tag, index) => (
              <TagsInput.Item key={`${tag}-${index}`} index={index} value={tag}>
                <TagsInput.ItemPreview>
                  <TagsInput.ItemText>{tag}</TagsInput.ItemText>
                  <TagsInput.ItemDeleteTrigger>×</TagsInput.ItemDeleteTrigger>
                </TagsInput.ItemPreview>
              </TagsInput.Item>
            ))
          }
        </TagsInputContext>
        <TagsInput.Input placeholder="输入后回车" />
      </TagsInput.Control>
    </TagsInput>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState(['React', 'Vue'])
    return (
      <StorySection description="value + onValueChange 外部持有标签数组（Root 薄升格首层，HiddenInput 内置）">
        <TagsInput {...args} value={value} onValueChange={(details) => setValue(details.value)}>
          <TagsInput.Label>技术标签</TagsInput.Label>
          <TagsInput.Control>
            <TagsInputContext>
              {(api) =>
                api.value.map((tag, index) => (
                  <TagsInput.Item key={`${tag}-${index}`} index={index} value={tag}>
                    <TagsInput.ItemPreview>
                      <TagsInput.ItemText>{tag}</TagsInput.ItemText>
                      <TagsInput.ItemDeleteTrigger>×</TagsInput.ItemDeleteTrigger>
                    </TagsInput.ItemPreview>
                  </TagsInput.Item>
                ))
              }
            </TagsInputContext>
            <TagsInput.Input placeholder="输入后回车" />
          </TagsInput.Control>
        </TagsInput>
        <output className="text-sm text-ink-dim">当前值：{value.join('、') || '无'}</output>
      </StorySection>
    )
  },
} satisfies Story

export const Limits = {
  name: '上限',
  render: (args) => (
    <StorySection description="max 3 枚封顶（超限输入拒绝，手动验收：连敲四个词）">
      <TagsInput {...args} defaultValue={['React', 'Vue']} max={3}>
        <TagsInput.Label>技术标签（最多 3 个）</TagsInput.Label>
        <TagsInput.Control>
          <TagsInputContext>
            {(api) =>
              api.value.map((tag, index) => (
                <TagsInput.Item key={`${tag}-${index}`} index={index} value={tag}>
                  <TagsInput.ItemPreview>
                    <TagsInput.ItemText>{tag}</TagsInput.ItemText>
                    <TagsInput.ItemDeleteTrigger>×</TagsInput.ItemDeleteTrigger>
                  </TagsInput.ItemPreview>
                </TagsInput.Item>
              ))
            }
          </TagsInputContext>
          <TagsInput.Input placeholder="输入后回车" />
        </TagsInput.Control>
      </TagsInput>
    </StorySection>
  ),
} satisfies Story

export const States = {
  name: '状态',
  render: (args) => (
    <StorySection description="整机 disabled / invalid">
      <TagsInput {...args} defaultValue={['React', 'Vue']} disabled>
        <TagsInput.Label>技术标签（禁用）</TagsInput.Label>
        <TagsInput.Control>
          <TagsInputContext>
            {(api) =>
              api.value.map((tag, index) => (
                <TagsInput.Item key={`${tag}-${index}`} index={index} value={tag}>
                  <TagsInput.ItemPreview>
                    <TagsInput.ItemText>{tag}</TagsInput.ItemText>
                    <TagsInput.ItemDeleteTrigger>×</TagsInput.ItemDeleteTrigger>
                  </TagsInput.ItemPreview>
                </TagsInput.Item>
              ))
            }
          </TagsInputContext>
          <TagsInput.Input placeholder="输入后回车" />
        </TagsInput.Control>
      </TagsInput>
      <TagsInput {...args} defaultValue={['React', 'Vue']} invalid>
        <TagsInput.Label>技术标签（无效）</TagsInput.Label>
        <TagsInput.Control>
          <TagsInputContext>
            {(api) =>
              api.value.map((tag, index) => (
                <TagsInput.Item key={`${tag}-${index}`} index={index} value={tag}>
                  <TagsInput.ItemPreview>
                    <TagsInput.ItemText>{tag}</TagsInput.ItemText>
                    <TagsInput.ItemDeleteTrigger>×</TagsInput.ItemDeleteTrigger>
                  </TagsInput.ItemPreview>
                </TagsInput.Item>
              ))
            }
          </TagsInputContext>
          <TagsInput.Input placeholder="输入后回车" />
        </TagsInput.Control>
      </TagsInput>
    </StorySection>
  ),
} satisfies Story
