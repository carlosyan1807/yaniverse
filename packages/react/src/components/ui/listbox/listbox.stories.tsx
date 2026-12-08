import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { listboxRecipe } from '@yaniverse/design/recipes'

import { createListCollection, Listbox } from '#/components/index.ts'
import { StoryRow, StorySection } from '#/stories/components/index.ts'
import { getKeys } from '#/stories/utils.ts'

interface Item {
  label: string
  value: string
  disabled?: boolean
}

const sizeOptions = getKeys(listboxRecipe.variants.size)
const roundedOptions = getKeys(listboxRecipe.variants.rounded)
const variantOptions = getKeys(listboxRecipe.variants.variant)

const collection = createListCollection<Item>({
  items: [
    { label: '苹果', value: 'apple' },
    { label: '香蕉', value: 'banana' },
    { label: '橙子', value: 'orange' },
    { label: '葡萄', value: 'grape' },
  ],
})

const meta = {
  component: Listbox,
  parameters: { layout: 'centered' },
  args: { collection: collection },
} satisfies Meta<typeof Listbox<Item>>

export default meta
type Story = StoryObj<typeof meta>

export const Default = {
  name: '基础用法',
  render: (args) => (
    <Listbox {...args}>
      <Listbox.Label>选择水果</Listbox.Label>
      <Listbox.Content>
        {collection.items.map((item) => (
          <Listbox.Item key={item.value} item={item}>
            {item.label}
          </Listbox.Item>
        ))}
      </Listbox.Content>
    </Listbox>
  ),
} satisfies Story

export const Controlled = {
  name: '受控',
  render: (args) => {
    const [value, setValue] = useState<string[]>(['banana'])
    const labelOf = (v: string) => collection.items.find((item) => item.value === v)?.label ?? v
    return (
      <StorySection description="value + onValueChange 外部持有选中态">
        <Listbox {...args} value={value} onValueChange={(details) => setValue(details.value)}>
          <Listbox.Label>选择水果</Listbox.Label>
          <Listbox.Content>
            {collection.items.map((item) => (
              <Listbox.Item key={item.value} item={item}>
                {item.label}
              </Listbox.Item>
            ))}
          </Listbox.Content>
        </Listbox>
        <output className="text-sm text-ink-dim">当前值：{value.map(labelOf).join('、') || '无'}</output>
      </StorySection>
    )
  },
} satisfies Story

/** 禁用项数据（ark 范式：`disabled` 写进选项数据，`getItemDisabled` 认）。 */
const disabledItems = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '橙子', value: 'orange' },
  { label: '葡萄', value: 'grape', disabled: true },
]
const disabledCollection = createListCollection({ items: disabledItems })

export const Disabled = {
  name: '禁用',
  render: (args) => (
    <StorySection description="整框禁用 / 单项禁用（葡萄，disabled 写进选项数据）">
      <Listbox {...args} disabled>
        <Listbox.Label>整框禁用</Listbox.Label>
        <Listbox.Content>
          {collection.items.map((item) => (
            <Listbox.Item key={item.value} item={item}>
              {item.label}
            </Listbox.Item>
          ))}
        </Listbox.Content>
      </Listbox>
      <Listbox {...args} collection={disabledCollection}>
        <Listbox.Label>单项禁用（葡萄）</Listbox.Label>
        <Listbox.Content>
          {disabledCollection.items.map((item) => (
            <Listbox.Item key={item.value} item={item}>
              {item.label}
            </Listbox.Item>
          ))}
        </Listbox.Content>
      </Listbox>
    </StorySection>
  ),
} satisfies Story

export const Multiple = {
  name: '多选',
  render: (args) => (
    <StorySection description="selectionMode=multiple 允许多个值">
      <Listbox {...args} selectionMode="multiple" defaultValue={['apple', 'banana']}>
        <Listbox.Label>选择水果（可多选）</Listbox.Label>
        <Listbox.Content>
          {collection.items.map((item) => (
            <Listbox.Item key={item.value} item={item}>
              {item.label}
            </Listbox.Item>
          ))}
        </Listbox.Content>
      </Listbox>
    </StorySection>
  ),
} satisfies Story

const citrusItems = [
  { label: '橙子', value: 'orange' },
  { label: '柠檬', value: 'lemon' },
]
const berryItems = [
  { label: '草莓', value: 'strawberry' },
  { label: '蓝莓', value: 'blueberry' },
]
const groupedCollection = createListCollection({ items: [...citrusItems, ...berryItems] })

export const OptionGroup = {
  name: '选项分组',
  render: (args) => (
    <StorySection description="ItemGroup + ItemGroupLabel 分组陈列（选项须归属所传 collection）">
      <Listbox {...args} collection={groupedCollection}>
        <Listbox.Label>选择水果</Listbox.Label>
        <Listbox.Content>
          <Listbox.ItemGroup>
            <Listbox.ItemGroupLabel>柑橘</Listbox.ItemGroupLabel>
            {citrusItems.map((item) => (
              <Listbox.Item key={item.value} item={item}>
                {item.label}
              </Listbox.Item>
            ))}
          </Listbox.ItemGroup>
          <Listbox.ItemGroup>
            <Listbox.ItemGroupLabel>浆果</Listbox.ItemGroupLabel>
            {berryItems.map((item) => (
              <Listbox.Item key={item.value} item={item}>
                {item.label}
              </Listbox.Item>
            ))}
          </Listbox.ItemGroup>
        </Listbox.Content>
      </Listbox>
    </StorySection>
  ),
} satisfies Story

export const Size = {
  name: '尺寸',
  render: (args) => (
    <StorySection description="size 三档 sm/md/lg：标签字号 + 搜索框高 + 选项行密度联动">
      <StoryRow>
        {sizeOptions.map((size) => (
          <Listbox key={size} {...args} size={size}>
            <Listbox.Label>size={size}</Listbox.Label>
            <Listbox.Input placeholder="搜索" />
            <Listbox.Content>
              <Listbox.ItemGroup>
                <Listbox.ItemGroupLabel>水果</Listbox.ItemGroupLabel>
                {collection.items.map((item) => (
                  <Listbox.Item key={item.value} item={item}>
                    {item.label}
                  </Listbox.Item>
                ))}
              </Listbox.ItemGroup>
            </Listbox.Content>
          </Listbox>
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Rounded = {
  name: '圆角',
  render: (args) => (
    <StorySection description="rounded 七档 none/xs/sm/md/lg/xl/full：只跟触发框（此处为搜索框），内容面板与选项行固定 md">
      <StoryRow>
        {roundedOptions.map((rounded) => (
          <Listbox key={rounded} {...args} rounded={rounded}>
            <Listbox.Label>rounded={rounded}</Listbox.Label>
            <Listbox.Input placeholder="搜索" />
            <Listbox.Content>
              {collection.items.map((item) => (
                <Listbox.Item key={item.value} item={item}>
                  {item.label}
                </Listbox.Item>
              ))}
            </Listbox.Content>
          </Listbox>
        ))}
      </StoryRow>
    </StorySection>
  ),
} satisfies Story

export const Variant = {
  name: '变体',
  render: (args) => (
    <StorySection description="variant 两档 outline/subtle">
      {variantOptions.map((variant) => (
        <Listbox key={variant} {...args} variant={variant}>
          <Listbox.Label>variant={variant}</Listbox.Label>
          <Listbox.Input placeholder="搜索" />
          <Listbox.Content>
            {collection.items.map((item) => (
              <Listbox.Item key={item.value} item={item}>
                {item.label}
              </Listbox.Item>
            ))}
          </Listbox.Content>
        </Listbox>
      ))}
    </StorySection>
  ),
} satisfies Story
